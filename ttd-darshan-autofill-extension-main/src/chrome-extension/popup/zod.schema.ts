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
      fname: "",
      age: "",
      gender: "Male",
      photoIdType: "Aadhaar Card",
      idProofNumber: "",
    },
  ],
  otherFields: {
    state: "",
    city: "",
    country: "",
    emailId: "",
    pincode: "",
  },
};

export interface OtherDetailsConverted {
  fields: BaseField[];
}

// Zod schemas
const personSchema = z.object({
  fname: z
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

  photoIdType: z.string().min(1, { message: "Photo ID Proof is required" }),

  idProofNumber: z
    .string()
    .min(1, { message: "Photo ID Number is required" })
    .max(12, { message: "Photo ID Number must be at most 12 characters" }),
});

const otherFieldsSchema = z.object({
  emailId: z
    .string()
    .min(1, { message: "Email is required" })
    .email({ message: "Invalid email format" }),
  city: z
    .string()
    .min(1, { message: "City is required" })
    .max(50, { message: "City must be under 50 characters" }),
  state: z
    .string()
    .min(1, { message: "State is required" })
    .max(50, { message: "State must be under 50 characters" })
    .regex(/^[a-zA-Z ]*$/, {
      message: "State must contain only letters and spaces",
    }),
  country: z
    .string()
    .min(1, { message: "Country is required" })
    .max(50, { message: "Country must be under 50 characters" })
    .regex(/^[a-zA-Z ]*$/, {
      message: "Country must contain only letters and spaces",
    }),
  pincode: z
    .string()
    .min(6, { message: "Pincode must be 6 digits" })
    .max(6, { message: "Pincode must be 6 digits" })
    .regex(/^\d{6}$/, { message: "Pincode must be a 6-digit number" }),
});

export const formSchema = z.object({
  formData: z.array(personSchema),
  otherFields: otherFieldsSchema,
});

export type FormType = z.infer<typeof formSchema>;
export type PersonType = z.infer<typeof personSchema>;
export type OtherFieldsType = z.infer<typeof otherFieldsSchema>;
