// ...existing code from src/FrontEnd/pages/Contact-Us.js...
import React from 'react'
import { ContactForm } from '../container/contact-form/ContactForm'
import { CTA } from '../components/cta/CTA'

export const ContactUs = () => {
    return (
        <>
            <ContactForm />
            <CTA />
        </>
    )
}
