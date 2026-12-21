import { GoabFileUploadCard } from "@abgov/react-components";

function Bug4279() {
  return (
    <>
      <h1>Bug 4279</h1>
      <p>
        Each Remove or Cancel button is named after its file, so a list of files can be
        navigated by button name. The visible button text is unchanged.
      </p>
      <h2>Uploaded</h2>
      <GoabFileUploadCard
        filename="payslip.pdf"
        size={12345}
        progress={100}
        onDelete={() => console.log("clicked")}
      />
      <h2>Uploading</h2>
      <GoabFileUploadCard
        filename="payslip.pdf"
        size={12345}
        progress={10}
        onCancel={() => console.log("clicked")}
      />
      <h2>Error</h2>
      <GoabFileUploadCard
        filename="payslip.pdf"
        size={12345}
        error="Upload failed"
        onDelete={() => console.log("clicked")}
      />
    </>
  );
}

export const Bug4279Route = {
  path: "bug4279",
  element: <Bug4279 />,
};
