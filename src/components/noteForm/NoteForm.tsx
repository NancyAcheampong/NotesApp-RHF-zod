import { useNoteProvider } from "../../context/NoteProvider";
import { useForm, type SubmitHandler } from "react-hook-form";
import { useState } from "react";
import TextInputs from "../inputs/textInputs/TextInputs";
import TextAreaInput from "../inputs/textAreaInput/TextAreaInput";
import SelectInputs from "../inputs/selectInputs/SelectInputs";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
// import styles from "./NoteForm.module.css";

export type Note = {
  id: number;
  title: string;
  description: string;
  priority: "Low" | "Medium" | "High";
  category: "Work" | "Personal" | "Other";
};

export const NoteSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  priority: z.enum(["Low", "Medium", "High"]),
  category: z.enum(["Work", "Personal", "Other"]),
});

export type NoteFormValues = z.infer<typeof NoteSchema>;

const NoteForm = () => {
  const [isFormVisible, setIsFormVisible] = useState(false);
  function toggleFormVisibility() {
    setIsFormVisible(!isFormVisible);
  }

  const { addNote } = useNoteProvider();

  const { register, reset, handleSubmit,
    formState: {errors}
   } = useForm<NoteFormValues>({
    resolver: zodResolver(NoteSchema )
  });

  const onSubmit: SubmitHandler<NoteFormValues> = (noteFormValues) => {
    // console.log(formData);
    // if (!state.formData.title || !state.formData.description) {
    // alert("Please fill in all required fields.");
    // return;
    // }

    const newNote: Note = {
      id: Date.now(),
      ...noteFormValues,
    };

    addNote(newNote);
    reset({
      title: "",
      description: "",
      priority: "Low",
      category: "Work",
    });
  };
  return (
    <div>
      <button onClick={toggleFormVisibility} className="toggle-button">
        {isFormVisible ? "Hide Form" : "Add New Note"}
      </button>

      {isFormVisible && (
        <form className="note-form" onSubmit={handleSubmit(onSubmit)}>
          <TextInputs label="Title" inputProps={register("title")} />
          {errors.title?.message}
          <TextAreaInput
            label="Description"
            textAreaProps={register("description")}
          />
          {errors.description?.message}
          <SelectInputs
            label="Priority"
            selectInputProps={register("priority")}
            options={[
              { value: "High", label: "High" },
              { value: "Medium", label: "Medium" },
              { value: "Low", label: "Low" },
            ]}
          />
          <SelectInputs
            label="Category"
            selectInputProps={register("category")}
            options={[
              { value: "Personal", label: "Personal" },
              { value: "Work", label: "Work" },
              { value: "Other", label: "Other" },
            ]}
          />

          <button type="submit" className="submitButton">
            Add Note
          </button>
        </form>
      )}
    </div>
  );
};

export default NoteForm;
