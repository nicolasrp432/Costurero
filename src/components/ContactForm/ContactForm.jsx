import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, AlertCircle, Upload, Trash2 } from 'lucide-react';
import { functions, storage } from '../../config/firebaseConfig';
import { httpsCallable } from 'firebase/functions';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import MagneticButton from '../ui/MagneticButton';

const FORM_DESTINATIONS = {
  firebase: false,
  formsubmit: true,
};

const inputClasses =
  'w-full rounded-xl bg-[#FBF9F5] border border-[#17211E]/15 px-4 py-3 text-sm text-[#17211E] placeholder-[#85908B] focus:outline-none focus:border-[#B85334] focus:bg-white transition-colors disabled:opacity-50';

const labelClasses =
  'block font-tech text-[10px] font-semibold uppercase tracking-[0.18em] text-[#58635E] mb-2';

const ContactForm = ({ type = 'general' }) => {
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    serviceType: '',
    preferredDate: '',
    preferredTime: '',
    specialRequirements: '',
    orderNumber: '',
    urgency: 'normal',
    attachments: [],
  });

  const [formStatus, setFormStatus] = useState({
    submitting: false,
    success: false,
    error: false,
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileUpload = async (files) => {
    if (!files || files.length === 0) return;

    setFormStatus((prev) => ({ ...prev, error: false, message: 'Subiendo archivos...' }));
    const uploadedUrls = [];

    try {
      for (const file of files) {
        if (file.size > 5 * 1024 * 1024) {
          setFormStatus((prev) => ({
            ...prev,
            error: true,
            message: 'Los archivos no deben superar los 5MB',
          }));
          return;
        }
        const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'application/pdf'];
        if (!allowedTypes.includes(file.type)) {
          setFormStatus((prev) => ({
            ...prev,
            error: true,
            message: 'Solo se permiten imágenes (JPG, PNG, GIF) y PDFs',
          }));
          return;
        }
        try {
          const fileRef = ref(storage, `form-attachments/${Date.now()}-${file.name}`);
          await uploadBytes(fileRef, file);
          const url = await getDownloadURL(fileRef);
          uploadedUrls.push(url);
        } catch (uploadError) {
          console.warn('Error uploading file:', uploadError);
        }
      }

      setFormData((prev) => ({
        ...prev,
        attachments: [...prev.attachments, ...uploadedUrls],
      }));
      setFormStatus((prev) => ({ ...prev, message: '' }));
    } catch {
      setFormStatus((prev) => ({
        ...prev,
        error: true,
        message: 'Error al subir archivos. Puedes continuar sin archivos adjuntos.',
      }));
    }
  };

  const sendToFormSubmit = (data) => {
    try {
      const form = document.createElement('form');
      form.action = 'https://formsubmit.co/nicolasrp432@gmail.com';
      form.method = 'POST';
      form.style.display = 'none';
      form.target = '_blank';

      Object.keys(data).forEach((key) => {
        if (key !== 'attachments' && data[key]) {
          const input = document.createElement('input');
          input.type = 'hidden';
          input.name = key;
          input.value = data[key];
          form.appendChild(input);
        }
      });

      const meta = [
        ['formType', type],
        ['_next', `${window.location.origin}/mensaje-enviado`],
        ['_subject', `Nuevo mensaje de ${data.name} - ${data.subject}`],
      ];
      meta.forEach(([name, value]) => {
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = name;
        input.value = value;
        form.appendChild(input);
      });

      document.body.appendChild(form);
      form.submit();
      setTimeout(() => {
        if (document.body.contains(form)) document.body.removeChild(form);
      }, 1000);
      return true;
    } catch (error) {
      console.warn('Error sending to FormSubmit.co:', error);
      return false;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus({
      submitting: true,
      success: false,
      error: false,
      message: 'Enviando formulario...',
    });

    try {
      let firebaseResult = { data: { success: false } };
      if (FORM_DESTINATIONS.firebase) {
        try {
          const handleContactForm = httpsCallable(functions, 'handleContactForm');
          firebaseResult = await handleContactForm({
            ...formData,
            type,
            submittedAt: new Date().toISOString(),
          });
        } catch (firebaseError) {
          console.warn('Error enviando a Firebase:', firebaseError);
        }
      }

      let formSubmitSuccess = false;
      if (FORM_DESTINATIONS.formsubmit) {
        formSubmitSuccess = sendToFormSubmit(formData);
      }

      const firebaseSuccess = FORM_DESTINATIONS.firebase && firebaseResult.data.success;
      const shouldSucceed =
        firebaseSuccess ||
        (FORM_DESTINATIONS.formsubmit && formSubmitSuccess) ||
        (!FORM_DESTINATIONS.firebase && !FORM_DESTINATIONS.formsubmit);

      if (shouldSucceed) {
        setFormStatus({
          submitting: false,
          success: true,
          error: false,
          message:
            'Mensaje enviado correctamente. Nos pondremos en contacto contigo a la mayor brevedad.',
        });

        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: '',
          serviceType: '',
          preferredDate: '',
          preferredTime: '',
          specialRequirements: '',
          orderNumber: '',
          urgency: 'normal',
          attachments: [],
        });

        if (fileInputRef.current) fileInputRef.current.value = '';

        setTimeout(() => {
          setFormStatus({ submitting: false, success: false, error: false, message: '' });
        }, 6000);
      } else {
        throw new Error('No se pudo enviar el formulario');
      }
    } catch {
      setFormStatus({
        submitting: false,
        success: false,
        error: true,
        message: 'Hubo un error al enviar el mensaje. Por favor, inténtalo de nuevo.',
      });
    }
  };

  return (
    <div className="space-y-6">
      {formStatus.success && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-start gap-3 rounded-xl border border-emerald-600/30 bg-emerald-50 px-4 py-3.5 text-sm text-emerald-900"
        >
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          <p className="m-0">{formStatus.message}</p>
        </motion.div>
      )}

      {formStatus.error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-start gap-3 rounded-xl border border-red-600/30 bg-red-50 px-4 py-3.5 text-sm text-red-900"
        >
          <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          <p className="m-0">{formStatus.message}</p>
        </motion.div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="name" className={labelClasses}>
              Nombre Completo *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Tu nombre completo"
              disabled={formStatus.submitting}
              className={inputClasses}
            />
          </div>

          <div>
            <label htmlFor="email" className={labelClasses}>
              Email *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Tu dirección de email"
              disabled={formStatus.submitting}
              className={inputClasses}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="phone" className={labelClasses}>
              Teléfono
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Tu número de teléfono"
              disabled={formStatus.submitting}
              className={inputClasses}
            />
          </div>

          <div>
            <label htmlFor="subject" className={labelClasses}>
              Asunto *
            </label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
              placeholder="Asunto de tu mensaje"
              disabled={formStatus.submitting}
              className={inputClasses}
            />
          </div>
        </div>

        {type === 'appointment' && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="serviceType" className={labelClasses}>
                  Tipo de Servicio *
                </label>
                <select
                  id="serviceType"
                  name="serviceType"
                  value={formData.serviceType}
                  onChange={handleChange}
                  required
                  disabled={formStatus.submitting}
                  className={inputClasses}
                >
                  <option value="">Selecciona un servicio</option>
                  <option value="arreglos">Arreglos y Transformaciones</option>
                  <option value="confeccion">Confección a Medida</option>
                  <option value="novia">Novia e Invitada</option>
                  <option value="abrigos">Abrigos de Piel</option>
                  <option value="uniformes">Uniformes y Batas</option>
                  <option value="fiesta">Trajes de Fiesta</option>
                  <option value="hogar">Textil Hogar</option>
                  <option value="clases">Clases de Patronaje</option>
                </select>
              </div>

              <div>
                <label htmlFor="preferredDate" className={labelClasses}>
                  Fecha Preferida *
                </label>
                <input
                  type="date"
                  id="preferredDate"
                  name="preferredDate"
                  value={formData.preferredDate}
                  onChange={handleChange}
                  required
                  min={new Date().toISOString().split('T')[0]}
                  disabled={formStatus.submitting}
                  className={inputClasses}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="preferredTime" className={labelClasses}>
                  Hora Preferida *
                </label>
                <select
                  id="preferredTime"
                  name="preferredTime"
                  value={formData.preferredTime}
                  onChange={handleChange}
                  required
                  disabled={formStatus.submitting}
                  className={inputClasses}
                >
                  <option value="">Selecciona una hora</option>
                  {['10:00', '11:00', '12:00', '13:00', '16:00', '17:00', '18:00'].map(
                    (h) => (
                      <option key={h} value={h}>
                        {h}
                      </option>
                    )
                  )}
                </select>
              </div>

              <div>
                <label htmlFor="specialRequirements" className={labelClasses}>
                  Requisitos Especiales
                </label>
                <input
                  type="text"
                  id="specialRequirements"
                  name="specialRequirements"
                  value={formData.specialRequirements}
                  onChange={handleChange}
                  placeholder="¿Alguna necesidad especial?"
                  disabled={formStatus.submitting}
                  className={inputClasses}
                />
              </div>
            </div>
          </>
        )}

        {type === 'tracking' && (
          <div>
            <label htmlFor="orderNumber" className={labelClasses}>
              Número de Pedido *
            </label>
            <input
              type="text"
              id="orderNumber"
              name="orderNumber"
              value={formData.orderNumber}
              onChange={handleChange}
              required
              placeholder="Introduce tu número de pedido o referencia"
              disabled={formStatus.submitting}
              className={inputClasses}
            />
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="urgency" className={labelClasses}>
              Nivel de Urgencia
            </label>
            <select
              id="urgency"
              name="urgency"
              value={formData.urgency}
              onChange={handleChange}
              disabled={formStatus.submitting}
              className={inputClasses}
            >
              <option value="normal">Normal</option>
              <option value="urgent">Urgente</option>
              <option value="very-urgent">Muy Urgente</option>
            </select>
          </div>

          <div>
            <label htmlFor="attachments" className={labelClasses}>
              Adjuntar Foto de la Prenda (máx. 5MB)
            </label>
            <input
              type="file"
              id="attachments"
              ref={fileInputRef}
              multiple
              accept="image/*,application/pdf"
              onChange={(e) => handleFileUpload(e.target.files)}
              disabled={formStatus.submitting}
              className="w-full rounded-xl bg-[#FBF9F5] border border-dashed border-[#17211E]/20 px-4 py-2.5 text-xs text-[#58635E] file:mr-3 file:rounded-lg file:border-0 file:bg-[#F7EAE4] file:px-3 file:py-1 file:text-xs file:font-semibold file:text-[#963D22]"
            />
          </div>
        </div>

        {formData.attachments.length > 0 && (
          <div className="rounded-xl bg-[#F3EFE6] border border-[#17211E]/10 p-4">
            <p className="font-tech text-[10px] uppercase tracking-[0.2em] text-[#B85334] mb-2">
              Archivos adjuntos
            </p>
            <ul className="space-y-2 list-none p-0 m-0">
              {formData.attachments.map((_, index) => (
                <li
                  key={index}
                  className="flex items-center justify-between text-xs text-[#17211E]"
                >
                  <span className="inline-flex items-center gap-2">
                    <Upload className="w-3.5 h-3.5 text-[#B85334]" /> Archivo {index + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setFormData((prev) => ({
                        ...prev,
                        attachments: prev.attachments.filter((_, i) => i !== index),
                      }))
                    }
                    className="text-red-600 hover:text-red-700 inline-flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Eliminar
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div>
          <label htmlFor="message" className={labelClasses}>
            Mensaje *
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            placeholder="Cuéntanos sobre tu prenda, arreglo o idea..."
            rows="5"
            disabled={formStatus.submitting}
            className={inputClasses}
          />
        </div>

        <label
          htmlFor="privacyPolicy"
          className="flex items-start gap-3 text-xs text-[#58635E] cursor-pointer"
        >
          <input
            type="checkbox"
            id="privacyPolicy"
            required
            disabled={formStatus.submitting}
            className="mt-0.5 h-4 w-4 accent-[#B85334]"
          />
          <span>
            He leído y acepto la{' '}
            <a
              href="/privacidad"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#B85334] underline font-medium"
            >
              Política de Privacidad
            </a>{' '}
            *
          </span>
        </label>

        <div className="pt-2">
          <MagneticButton
            type="submit"
            variant="pine"
            size="lg"
            disabled={formStatus.submitting}
            className="w-full sm:w-auto"
          >
            {formStatus.submitting
              ? 'Enviando...'
              : type === 'appointment'
              ? 'Solicitar Cita'
              : type === 'tracking'
              ? 'Consultar Estado'
              : 'Enviar Mensaje'}
          </MagneticButton>
        </div>
      </form>
    </div>
  );
};

export default ContactForm;
