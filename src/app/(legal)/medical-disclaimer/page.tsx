import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Medical Disclaimer",
  description: "Important information about the limits of the medical content on Colon Polyps Guide.",
  alternates: {
    canonical: "https://colon-polyps.com/medical-disclaimer",
  },
};

export default function MedicalDisclaimerPage() {
  return (
    <LegalPage title="Medical Disclaimer" updatedAt="August 1, 2026">
      <p>
        Colon Polyps Guide (&ldquo;the Site,&rdquo; &ldquo;we,&rdquo; &ldquo;us&rdquo;) publishes general
        educational information about colon polyps, colon cleansing, diet,
        and related topics. Nothing on this Site is, or is intended to be,
        medical advice, diagnosis, or treatment.
      </p>

      <h2>Not a substitute for professional care</h2>
      <p>
        The content on this Site is not a substitute for professional
        medical advice, examination, diagnosis, or treatment. Always seek
        the advice of a physician or other qualified health provider with
        any questions you may have about a medical condition, symptoms, or
        before starting any diet, supplement, or cleansing regimen. Never
        disregard professional medical advice or delay seeking it because of
        something you read on this Site.
      </p>

      <h2>No doctor-patient relationship</h2>
      <p>
        Using this Site, contacting us, or reading our content does not
        create a doctor-patient, therapist-patient, or any other healthcare
        provider relationship between you and the Site, its authors, or its
        operators.
      </p>

      <h2>Emergencies</h2>
      <p>
        If you believe you may have a medical emergency, call your doctor or
        emergency services immediately. Do not rely on this Site for
        emergency medical guidance.
      </p>

      <h2>Accuracy and currency of information</h2>
      <p>
        We link to and cite reputable sources such as the National Institutes
        of Health, the American Cancer Society, the Centers for Disease
        Control and Prevention, and the Mayo Clinic wherever possible, and we
        aim to keep content current. Medical knowledge and guidelines change
        over time, and we make no warranty, express or implied, regarding the
        completeness, accuracy, reliability, or timeliness of any content on
        this Site.
      </p>

      <h2>Questions</h2>
      <p>
        If you have questions about this disclaimer, see our{" "}
        <Link href="/terms">Terms of Use</Link> or contact us at{" "}
        <a href="mailto:contact@colon-polyps.com">contact@colon-polyps.com</a>.
      </p>
    </LegalPage>
  );
}
