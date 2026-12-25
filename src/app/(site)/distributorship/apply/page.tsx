import { Metadata } from "next";
import DistributorForm from "@/components/forms/DistributorForm";

export const metadata: Metadata = {
  title: "Apply for Distributorship | Eriezon Crop Science India",
  description: "Submit your application to become an official distributor or dealer for Eriezon Crop Science India.",
};

export default function ApplyPage() {
  return (
    <>
      <section style={{ backgroundColor: "#1f4e3d", color: "#fff", padding: "192px 0 72px", textAlign: "center", borderBottom: "3px solid #f7c35f" }}>
        <div className="container">
          <h1 style={{ fontSize: "2.5rem", marginBottom: "14px", color: "#fff" }}>Distributorship Application</h1>
          <p style={{ fontSize: "1.1rem", maxWidth: "600px", margin: "0 auto", color: "rgba(255,255,255,0.88)" }}>
            Complete the form below to register your interest. Our team will review your application and get in touch within 48 hours.
          </p>
        </div>
      </section>

      <section className="container" style={{ paddingTop: "64px", paddingBottom: "80px", maxWidth: "800px" }}>
        <DistributorForm />
      </section>
    </>
  );
}
