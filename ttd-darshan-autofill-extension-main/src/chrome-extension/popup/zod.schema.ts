import z from "zod";

// constants

export interface BaseField {
  key: string;
  value: string;
  fieldType: "text" | "select";
  searchType: "name";
}

export interface ConvertedData {
  id: string;
  name: string;
  fields: BaseField[];
}

export const defaultValues: FormType = {
  formData: [
    {
      name: "",
      age: "",
      gender: "Male",
      idType: "Aadhaar Card",
      idNumber: "",
    },
  ],
  otherFields: {
    gothram: "",
    pilgrimState: "",
    pilgrimCity: "",
    pilgrimCountry: "",
    pilgrimEmail: "",
    pilgrimPincode: "",
  },
};

export interface OtherDetailsConverted {
  fields: BaseField[];
}

// Zod schemas
const personSchema = z.object({
  name: z
    .string()
    .min(1, { message: "Name is required" })
    .max(80, { message: "Name must be under 80 characters" })
    .regex(/^[a-zA-Z ]*$/, {
      message: "Name must contain only letters and spaces",
    }),

  age: z
    .string()
    .refine(
      (val) => /^\d{1,3}$/.test(val) && Number(val) > 0 && Number(val) < 130,
      {
        message: "Age must be a valid number between 1 and 129",
      }
    ),

  gender: z.enum(["Male", "Female", "Other"]),

  idType: z.string().min(1, { message: "Photo ID Proof is required" }),

  idNumber: z
    .string()
    .min(1, { message: "Photo ID Number is required" })
    .max(12, { message: "Photo ID Number must be at most 12 characters" }),
});

const otherFieldsSchema = z.object({
  gothram: z
    .string()
    .min(1, { message: "Gothram is required" })
    .max(50, { message: "Invalid Gothram format" }),
  pilgrimEmail: z
    .string()
    .min(1, { message: "Email is required" })
    .email({ message: "Invalid email format" }),
  pilgrimCity: z
    .string()
    .min(1, { message: "pilgrimCity is required" })
    .max(50, { message: "pilgrimCity must be under 50 characters" }),
  pilgrimState: z
    .string()
    .min(1, { message: "pilgrimState is required" })
    .max(50, { message: "pilgrimState must be under 50 characters" })
    .regex(/^[a-zA-Z ]*$/, {
      message: "pilgrimState must contain only letters and spaces",
    }),
  pilgrimCountry: z
    .string()
    .min(1, { message: "pilgrimCountry is required" })
    .max(50, { message: "pilgrimCountry must be under 50 characters" })
    .regex(/^[a-zA-Z ]*$/, {
      message: "pilgrimCountry must contain only letters and spaces",
    }),
  pilgrimPincode: z
    .string()
    .min(6, { message: "pilgrimPincode must be 6 digits" })
    .max(6, { message: "pilgrimPincode must be 6 digits" })
    .regex(/^\d{6}$/, { message: "pilgrimPincode must be a 6-digit number" }),
});

export const formSchema = z.object({
  formData: z.array(personSchema),
  otherFields: otherFieldsSchema,
});

export type FormType = z.infer<typeof formSchema>;
export type PersonType = z.infer<typeof personSchema>;
export type OtherFieldsType = z.infer<typeof otherFieldsSchema>;
