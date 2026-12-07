import { useState } from "react";
import { Form } from "react-router";

export default function SendDrawingStep() {
  const [drawingType, setDrawingType] = useState("sketch");

  return (
    <s-section>
      <s-stack gap="base">
        <s-stack>
          <s-heading fontSize="large-200">Start drawing</s-heading>
          <s-paragraph>
            Upload a sketch for feedback, or send the finished drawing.
          </s-paragraph>
        </s-stack>
        <Form method="post" encType="multipart/form-data">
          <input type="hidden" name="formType" value="send-drawing" />
          <input type="hidden" name="drawingType" value={drawingType} />

          <s-stack gap="base">
            <s-drop-zone
              label="Upload image"
              name="drawingFile"
              accept=".jpg,.png,.webp"
              required
            />

            <s-text>What are you sending?</s-text>
            <s-stack direction="inline" gap="base">
              <s-button
                type="button"
                icon="edit"
                variant={drawingType === "sketch" ? "primary" : "secondary"}
                onClick={() => setDrawingType("sketch")}
              >
                Sketch
              </s-button>
              <s-button
                type="button"
                icon="image"
                variant={
                  drawingType === "finalDrawing" ? "primary" : "secondary"
                }
                onClick={() => setDrawingType("finalDrawing")}
              >
                Final drawing
              </s-button>
            </s-stack>
            <s-text-area
              label="Message (optional)"
              placeholder="Add a message to the client..."
              name="drawingMessage"
              rows={3}
            />

            <s-button type="submit" variant="primary">
              {drawingType === "sketch" ? "Send sketch" : "Send final drawing"}
            </s-button>
          </s-stack>
        </Form>
      </s-stack>
    </s-section>
  );
}
