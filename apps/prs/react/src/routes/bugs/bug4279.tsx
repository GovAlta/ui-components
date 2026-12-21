import { GoabFileUploadCard } from "@abgov/react-components";

export default function Bug4279Page() {
  return (
    <>
      <h1>Bug 4279: File upload card button names</h1>
      <p>
        Each Remove or Cancel button is named after its file, so a list of files can be
        navigated by button name. The visible button text is unchanged.
      </p>
      <GoabFileUploadCard
        filename="payslip.pdf"
        size={12345}
        progress={100}
        onDelete={() => console.log("clicked")}
      />
      <GoabFileUploadCard
        filename="payslip.pdf"
        size={12345}
        progress={10}
        onCancel={() => console.log("clicked")}
      />
      <GoabFileUploadCard
        filename="payslip.pdf"
        size={12345}
        error="Upload failed"
        onDelete={() => console.log("clicked")}
      />
    </>
  );
}
