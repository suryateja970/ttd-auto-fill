import React, { useEffect } from "react";
import { Trash2, Plus, RotateCcw, Play, Save, Timer, History } from "lucide-react";
import { useFieldArray, useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { defaultValues, formSchema, FormType } from "./zod.schema";

const DynamicFormReact: React.FC = () => {
  const {
    control,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isValid }
  } = useForm<FormType>({
    resolver: zodResolver(formSchema),
    defaultValues,
    mode: "onChange"
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "formData",
  });

  const formData = watch("formData");
  const otherFields = watch("otherFields");

  const showToast = async (text = "Default message",
    duration = 3000,
    type = "success") => {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    if (tab?.id && tab.status === "complete") {
      chrome.tabs.sendMessage(tab.id, {
        type: "SHOW_TOAST", payload: {
          text,
          duration, type
        }
      });
    }
  }

  const sendMessageToContentScript = async () => {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    if (tab?.id && tab.status === "complete") {
      chrome.tabs.sendMessage(tab.id, { type: "RUN_SCRIPT", payload: { formData, otherFields } }, (response) => {
        if (chrome.runtime.lastError && response) {
          console.error("Error:", chrome.runtime.lastError.message);
        }
      });
    } else {
      console.warn("Tab not ready. Try again after load.");
    }

  };

  const addNewRow = (): void => {
    append({
      name: "",
      age: "",
      gender: "Male",
      idType: "Aadhaar Card",
      idNumber: "",
    });
  };

  const deleteRow = (index: number): void => {
    if (fields.length > 1) {
      remove(index);
    } else {
      showToast("At least one form entry is required", 300, 'error')
    }
  };



  const onSubmit = (data: FormType): void => {
    try {
      // Store in memory instead of localStorage for Claude.ai compatibility
      const savedData = {
        formData: data.formData,
        otherFields: data.otherFields
      };

      localStorage.setItem('formdata', JSON.stringify(savedData));

      showToast("Form data saved successfully!", 300, 'success')

    } catch (error) {
      console.error("Error saving form data:", error);
      showToast("Error saving form data. Check console for details.", 300, 'error')

    }
  };

  const clearData = (): void => {
    reset(defaultValues);
    localStorage.clear();
    showToast("Form data cleared!", 300, 'success')
  };

  const byPassTimer = async () => {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    chrome.scripting.executeScript(
      {
        target: { tabId: tab.id as number },
        files: ["script.js"],
        world: "MAIN", // ✅ Add this line to inject into the page's main JS context
      },
      (result) => {
        console.log("Injection result:", result);
      }
    );

    // if (tab?.id && tab.status === "complete") {
    //   chrome.tabs.sendMessage(tab.id, { type: "BY_PASS_TIMER" }, (response) => {
    //     if (chrome.runtime.lastError && response) {
    //       console.error("Error:", chrome.runtime.lastError.message);
    //     }
    //   });
    // } else {
    //   console.warn("Tab not ready. Try again after load.");
    // }
  }

  function loadDataFromLocalstorage() {
    const data = localStorage.getItem('formdata')
    const parsed = data ? JSON.parse(data) : {};

    if (Object.entries(parsed).length) {
      reset(parsed);
    } else {
      reset(defaultValues);
    }
  }
  // Load saved data on component mount
  useEffect(() => {
    loadDataFromLocalstorage()
  }, [reset]);

  const renderErrorMessage = (error: any): JSX.Element | null => {
    if (!error) return null;
    return <p className="text-red-500 text-sm mt-1">{error.message}</p>;
  };

  return (
    <div className="bg-gray-100 w-full min-h-screen p-6">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            TTD Divya anughraha darshan Autofill
          </h1>
          <p className="text-gray-600">
            Autofill user details and bypass the queue.
          </p>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">

          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-800">
              Bypass queue
            </h2>
            <div className="flex justify-end gap-1">
              <button
                type="button"
                onClick={byPassTimer}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
              >
                <Timer size={16} />
                Skip queue
              </button>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Main Form */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">

            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-800">
                Form Entries
              </h2>
              <div className="flex justify-end gap-1">
                <button
                  type="button"
                  onClick={addNewRow}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
                >
                  <Plus size={16} />
                  Add New
                </button>
                <button
                  type="button"
                  onClick={loadDataFromLocalstorage}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
                >
                  <History size={16} />
                  Fetch From History
                </button>
                <button
                  type="submit"
                  disabled={!isValid}
                  title={!isValid ? 'Please fill all the fields to enable save button' : ''}
                  className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-colors ${isValid ? 'bg-green-600 hover:bg-green-700 text-white' : 'bg-gray-400 text-gray-200 cursor-not-allowed'
                    }`}
                >
                  <Save size={16} />
                  Save Form
                </button>
              </div>
            </div>

            <div className="space-y-4">
              {fields?.map((field, index) => (
                <div
                  key={field.id}
                  className="border border-gray-200 rounded-lg p-4 bg-gray-50"
                >
                  <div className="grid grid-cols-1 gap-4 items-start">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Name *
                      </label>
                      <Controller
                        name={`formData.${index}.name`}
                        control={control}
                        render={({ field }) => (
                          <input
                            {...field}
                            type="text"
                            className={`w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 ${errors.formData?.[index]?.name ? 'border-red-500' : 'border-gray-300'
                              }`}
                            placeholder="Enter full name"
                          />
                        )}
                      />
                      {renderErrorMessage(errors.formData?.[index]?.name)}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Age *
                      </label>
                      <Controller
                        name={`formData.${index}.age`}
                        control={control}
                        render={({ field }) => (
                          <input
                            {...field}
                            type="text"
                            className={`w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 ${errors.formData?.[index]?.age ? 'border-red-500' : 'border-gray-300'
                              }`}
                            placeholder="Enter age"
                          />
                        )}
                      />
                      {renderErrorMessage(errors.formData?.[index]?.age)}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Gender *
                      </label>
                      <Controller
                        name={`formData.${index}.gender`}
                        control={control}
                        render={({ field }) => (
                          <select
                            {...field}
                            className={`w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 ${errors.formData?.[index]?.gender ? 'border-red-500' : 'border-gray-300'
                              }`}
                          >
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                          </select>
                        )}
                      />
                      {renderErrorMessage(errors.formData?.[index]?.gender)}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        ID Type *
                      </label>
                      <Controller
                        name={`formData.${index}.idType`}
                        control={control}
                        render={({ field }) => (
                          <select
                            {...field}
                            className="w-full p-2 border border-gray-300 rounded-md bg-gray-100"
                            disabled
                          >
                            <option value="Aadhaar Card">Aadhaar Card</option>
                          </select>
                        )}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        ID Number *
                      </label>
                      <Controller
                        name={`formData.${index}.idNumber`}
                        control={control}
                        render={({ field }) => (
                          <input
                            {...field}
                            type="text"
                            className={`w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 ${errors.formData?.[index]?.idNumber ? 'border-red-500' : 'border-gray-300'
                              }`}
                            placeholder="Enter ID number"
                            maxLength={12}
                          />
                        )}
                      />
                      {renderErrorMessage(errors.formData?.[index]?.idNumber)}
                    </div>

                    <div className="flex items-end">
                      <button
                        type="button"
                        onClick={() => deleteRow(index)}
                        disabled={fields.length === 1}
                        className={`w-full px-3 py-2 rounded-md transition-colors flex items-center justify-center gap-1 ${fields.length === 1
                          ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          : 'bg-red-500 hover:bg-red-600 text-white'
                          }`}
                      >
                        <Trash2 size={16} />
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Other Details Form */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Other Details
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Gothram *
                </label>
                <Controller
                  name="otherFields.gothram"
                  control={control}
                  render={({ field }) => (
                    <input
                      {...field}
                      type="text"
                      className={`w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 ${errors.otherFields?.gothram ? 'border-red-500' : 'border-gray-300'
                        }`}
                      placeholder="Enter gothram"
                    />
                  )}
                />
                {renderErrorMessage(errors.otherFields?.gothram)}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email ID *
                </label>
                <Controller
                  name="otherFields.pilgrimEmail"
                  control={control}
                  render={({ field }) => (
                    <input
                      {...field}
                      type="email"
                      className={`w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 ${errors.otherFields?.pilgrimEmail ? 'border-red-500' : 'border-gray-300'
                        }`}
                      placeholder="Enter email address"
                    />
                  )}
                />
                {renderErrorMessage(errors.otherFields?.pilgrimEmail)}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  pilgrimState *
                </label>
                <Controller
                  name="otherFields.pilgrimState"
                  control={control}
                  render={({ field }) => (
                    <input
                      {...field}
                      type="text"
                      className={`w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 ${errors.otherFields?.pilgrimState ? 'border-red-500' : 'border-gray-300'
                        }`}
                      placeholder="Enter pilgrimState"
                    />
                  )}
                />
                {renderErrorMessage(errors.otherFields?.pilgrimState)}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  pilgrimCity *
                </label>
                <Controller
                  name="otherFields.pilgrimCity"
                  control={control}
                  render={({ field }) => (
                    <input
                      {...field}
                      type="text"
                      className={`w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 ${errors.otherFields?.pilgrimCity ? 'border-red-500' : 'border-gray-300'
                        }`}
                      placeholder="Enter pilgrimCity"
                    />
                  )}
                />
                {renderErrorMessage(errors.otherFields?.pilgrimCity)}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  pilgrimCountry *
                </label>
                <Controller
                  name="otherFields.pilgrimCountry"
                  control={control}
                  render={({ field }) => (
                    <input
                      {...field}
                      type="text"
                      className={`w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 ${errors.otherFields?.pilgrimCountry ? 'border-red-500' : 'border-gray-300'
                        }`}
                      placeholder="Enter pilgrimCountry"
                    />
                  )}
                />
                {renderErrorMessage(errors.otherFields?.pilgrimCountry)}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  pilgrimPincode *
                </label>
                <Controller
                  name="otherFields.pilgrimPincode"
                  control={control}
                  render={({ field }) => (
                    <input
                      {...field}
                      type="text"
                      className={`w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 ${errors.otherFields?.pilgrimPincode ? 'border-red-500' : 'border-gray-300'
                        }`}
                      placeholder="Enter 6-digit pilgrimPincode"
                      maxLength={6}
                    />
                  )}
                />
                {renderErrorMessage(errors.otherFields?.pilgrimPincode)}
              </div>
            </div>
          </div>
        </form>

        {/* Action Buttons */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex flex-wrap gap-4">
            <button
              onClick={sendMessageToContentScript}
              className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
            >
              <Play size={16} />
              Execute Autofill
            </button>

            <button
              onClick={byPassTimer}
              className="bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
            >
              <RotateCcw size={16} />
              Skip queue
            </button>

            <button
              onClick={clearData}
              className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
            >
              <RotateCcw size={16} />
              Clear All Data
            </button>
          </div>

          <div className="mt-4 p-4 bg-blue-50 rounded-lg">
            <h4 className="font-medium text-blue-800 mb-2">Instructions:</h4>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• Fill out the form entries and other details above</li>
              <li>• Click "Save Form" to validate and save your data</li>
              <li>• Use "Execute Autofill" to automatically fill matching forms on other pages</li>
              <li>• Use "Bypass Timer" to skip waiting periods (if applicable)</li>
              <li>• Form validation ensures all required fields are properly filled</li>
            </ul>
          </div>
        </div>

        {/* Form Status */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Form Status
          </h3>
          <div className={`p-3 rounded-lg ${isValid ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
            <p className="font-medium">
              {isValid ? '✅ Form is valid and ready to submit' : '❌ Please fix validation errors above'}
            </p>
            {!isValid && (
              <p className="text-sm mt-1">
                Check the red error messages next to invalid fields
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DynamicFormReact;