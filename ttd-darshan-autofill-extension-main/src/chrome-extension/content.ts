import {
  BaseField,
  ConvertedData,
  OtherDetailsConverted,
  OtherFieldsType,
  PersonType,
} from "./popup/zod.schema";
const convertToData = (
  baseFields: BaseField[],
  entries: PersonType[]
): ConvertedData[] => {
  return entries?.map((entry) => {
    const fields = baseFields?.map((field) => ({
      ...field,
      value: (entry[field.key as keyof PersonType] as string) || field.value,
    }));

    return {
      id: crypto.randomUUID(),
      name: entry.name || "Unnamed",
      fields,
    };
  });
};

const convertOtherDetails = (
  baseFields: BaseField[],
  otherData: OtherFieldsType
): OtherDetailsConverted => {
  const fields = baseFields?.map((field) => ({
    ...field,
    value: otherData[field.key as keyof OtherFieldsType] || field.value,
  }));

  return { fields };
};

const baseFields: BaseField[] = [
  { key: "name", value: "", fieldType: "text", searchType: "name" },
  { key: "age", value: "", fieldType: "text", searchType: "name" },
  { key: "gender", value: "", fieldType: "select", searchType: "name" },
  {
    key: "idType",
    value: "Aadhaar Card",
    fieldType: "select",
    searchType: "name",
  },
  { key: "idNumber", value: "", fieldType: "text", searchType: "name" },
];

const otherFieldsBase: BaseField[] = [
  { key: "gothram", value: "", fieldType: "text", searchType: "name" },
  { key: "pilgrimState", value: "", fieldType: "text", searchType: "name" },
  { key: "pilgrimCity", value: "", fieldType: "text", searchType: "name" },
  { key: "pilgrimCountry", value: "", fieldType: "text", searchType: "name" },
  { key: "pilgrimEmail", value: "", fieldType: "text", searchType: "name" },
  { key: "pilgrimPincode", value: "", fieldType: "text", searchType: "name" },
];``

const executeScript = (formData: any, otherFields: any): void => {
  try {
    console.log('location', window.location);
    
    // Convert the current form pilgrimState into the structured data format required for autofilling.
    const data: ConvertedData[] = convertToData(baseFields, formData);
    const otherDetailsConverted: OtherDetailsConverted = convertOtherDetails(
      otherFieldsBase,
      otherFields
    );

    /**
     * Prepares an input field for value setting by focusing it and selecting existing text.
     * @param input The HTML input or select element to prepare.
     */
    function prepareInputField(
      input: HTMLInputElement | HTMLSelectElement
    ): void {
      input.focus();

      // Select text only if it's a text-like input element.
      if (input.type === "text" || input.type === "number") {
        (input as HTMLInputElement).select();
      }
    }

    /**
     * Sets the value of a given form element, with special handling for custom dropdowns.
     * @param input The HTML input or select element.
     * @param value The value to set.
     * @param isSelect A boolean indicating if the element is a select dropdown.
     */
    function setInputValue(
      input: HTMLInputElement | HTMLSelectElement,
      value: string,
      isSelect: boolean = false
    ): void {
      prepareInputField(input);

      if (isSelect) {
        // For custom dropdowns, we simulate a click to open them.
        input.click();

        // A timeout is necessary to wait for the dropdown options to become available in the DOM.
        setTimeout(() => {
          let optionElement: Node | null = null;
          // The target page uses a specific class for dropdown items, identifiable via XPath.
          if (input.name === "gender" || input.name === "idType") {
            const xpath = `//li[contains(@class, 'floatingDropdown_listItem') and text()="${value}"]`;
            optionElement = document.evaluate(
              xpath,
              document,
              null,
              XPathResult.FIRST_ORDERED_NODE_TYPE,
              null
            ).singleNodeValue;
          }

          if (optionElement) {
            (optionElement as HTMLElement).click();
          } else {
            // Fallback for standard <select> elements.
            input.value = value;
            input.dispatchEvent(new Event("change", { bubbles: true }));
          }
        }, 200); // 200ms delay for the dropdown to render.
      } else {
        // For text inputs, especially in frameworks like React, simply setting .value is often not enough.
        // We dispatch multiple events to ensure any listeners are triggered.
        input.setAttribute("value", value);
        Object.defineProperty(input, "value", {
          writable: true,
          value: value,
        });
        input.value = value;

        ["input", "change", "blur", "focus"].forEach((eventType) => {
          input.dispatchEvent(
            new Event(eventType, {
              bubbles: true,
              cancelable: true,
            })
          );
        });

        // Additional handling for floating label animations.
        if (input.classList.contains("floating-input")) {
          input.dispatchEvent(new Event("focus", { bubbles: true }));
          setTimeout(() => {
            input.dispatchEvent(new Event("blur", { bubbles: true }));
          }, 100);
        }
      }
    }

    /**
     * Orchestrates the entire autofill process for all form sections.
     * @param records An array of main form entries to be filled.
     * @param otherDetails The object containing other details to be filled.
     */
    function autofillForm(
      records: ConvertedData[],
      otherDetails?: OtherDetailsConverted
    ): void {
      // Process each dynamic form row (e.g., each person).
      records?.forEach((record, parentIndex) => {
        record?.fields?.forEach((field: BaseField, index: number) => {
          const elements = document.querySelectorAll<
            HTMLInputElement | HTMLSelectElement
          >(`input[name="${field.key}"], select[name="${field.key}"]`);
          // A staggered timeout ensures each field is filled sequentially, improving reliability.
          setTimeout(() => {
            // Target the correct element for the current row.
            const targetElement = elements[parentIndex] || elements[0];
            if (targetElement) {
              setInputValue(
                targetElement,
                field.value,
                field.fieldType === "select"
              );
            }
          }, index * 400); // 400ms delay between fields.
        });
      });

      // Process the "Other Details" section after the main form.
      if (otherDetails?.fields?.length) {
        otherDetails?.fields?.forEach((field: BaseField, index: number) => {
          const elements = document.querySelectorAll<
            HTMLInputElement | HTMLSelectElement
          >(`input[name="${field.key}"], select[name="${field.key}"]`);
          // The delay is calculated to start after all main form fields are processed.
          setTimeout(() => {
            // These fields are not in an array, so we always target the first match.
            const targetElement = elements[0];
            if (targetElement) {
              setInputValue(
                targetElement,
                field.value,
                field.fieldType === "select"
              );
            }
          }, (index + records.length * 5) * 400);
        });
      }
    }

    // Execute the autofill process with the prepared data.
    autofillForm(data, otherDetailsConverted);

    showToast("Autofill script executed! Check console for details.");
  } catch (error) {
    console.error("Error executing script:", error);
    showToast(
      "Error executing autofill script. Check console for details.",
      300,
      "error"
    );
  }
};

function showToast(
  message: string,
  duration: number = 3000,
  type: "success" | "error" | "warning" = "success"
) {
  const existing = document.getElementById("my-extension-toast");
  if (existing) existing.remove();

  const toast = document.createElement("div");
  toast.id = "my-extension-toast";
  toast.textContent = message;

  const baseStyle = {
    position: "fixed",
    bottom: "30px",
    left: "50%",
    transform: "translateX(-50%)",
    color: "#fff",
    padding: "12px 24px",
    borderRadius: "8px",
    fontSize: "14px",
    zIndex: "9999",
    boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
    transition: "opacity 0.3s ease",
    opacity: "1",
    background: "#323232", // default
  };

  switch (type) {
    case "success":
      baseStyle.background = "#75b798"; // green
      break;
    case "error":
      baseStyle.background = "#ea868f"; // red
      break;
    case "warning":
      baseStyle.background = "#ffda6a"; // orange
      break;
  }

  Object.assign(toast.style, baseStyle);
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

const byPassTimer = (): void => {
  // Inject `react-access.js` into the page context
  const script = document.createElement("script");
  script.src = chrome.runtime.getURL("./script.js");
  script.onload = () => {
    script?.remove(); // Clean up after injection
  };
  (document.head || document.documentElement).appendChild(script);

  // try {
  //   const el: any = document.querySelector(
  //     "#timer-page > div:nth-child(2) > div:nth-child(2)"
  //   );
  //   if (!el) {
  //     showToast("Timer element not found", 300, "warning");
  //     return;
  //   }
  //   const allProps = Object.getOwnPropertyNames(el);
  //   console.log("allProps", allProps);
  //   const fiberKey = allProps.find((k) => k.startsWith("__reactFiber$"));
  //   if (!fiberKey) {
  //     showToast("React Fiber key not found", 300, "warning");
  //     return;
  //   }
  //   const fiber = el[fiberKey];
  //   console.log("fiber", fiber);
  //   let current = fiber;
  //   while (current) {
  //     if (current.memoizedProps?.closeTimer) {
  //       console.log("Found it!", current.memoizedProps.closeTimer);
  //       current.memoizedProps.closeTimer();
  //       showToast("Timer bypassed successfully", 300, "success");
  //       return;
  //     }
  //     current = current.return;
  //   }
  //   showToast("Timer bypass element not found", 300, "warning");
  // } catch (error: any) {
  //   showToast("Error bypassing timer: " + error.message, 300, "error");
  //   console.error("Error bypassing timer:", error);
  // }
};

chrome.runtime.onMessage.addListener((message, _, sendResponse) => {
  if (message.type === "RUN_SCRIPT") {
    try {
      executeScript(message?.payload?.formData, message?.payload?.otherFields);

      sendResponse({ reply: "data injected" });
    } catch (err) {
      sendResponse({ reply: "error while injecting data" });
    }

    // ✅ Tell Chrome you're using async response
    return true;
  }

  if (message.type === "SHOW_TOAST") {
    const {
      text = "Default message",
      duration = 3000,
      type = "success",
    } = message.payload || {};
    showToast(text, duration, type);
    sendResponse({ reply: "toast shown" });
    return true;
  }

  if (message.type === "BY_PASS_TIMER") {
    console.log("im called");
    byPassTimer();
    sendResponse({ reply: "timer bypassed" });
    return true;
  }
});
