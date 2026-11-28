import {useState} from "react";
import {useCreateTask} from "../model/useCreateTask";
import {validationCreateTask} from "../model/validation";
import {Form} from "@/shared/ui/form";
import {Field, TextareaField} from "@/shared/ui/field";
import {Checkbox} from "@/shared/ui/checkbox";


const CreateTaskForm = () => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [isImportant, setIsImportant] = useState(false);
    const [errors, setErrors] = useState({});

    const handleChange = () => {
        if(isImportant){
            setIsImportant(false);
        }else{
            setIsImportant(true);
        }
    }

    const createMutation = useCreateTask();

    const handleSubmit = (e) => {
        setErrors({});
        e.preventDefault();

        const validationErrors = validationCreateTask(title);
        setErrors(validationErrors);
        if(Object.keys(validationErrors).length > 0){
            return;
        }

        createMutation.mutate(
            {title, description},
            {
                onError: (error) => {
                    setErrors((prev) => ({
                        ...prev,
                        form: error?.userMessage
                    }));
                }
            }
        )
    }
    return (
            <Form
                noValidate
                title="Создание задачи"
                btnText="Создать"
                isLoading={createMutation.isPending}
                loaderText={"Идет создание..."}
                className="block"
                error={errors?.form}
                onSubmit={handleSubmit}
            >

                <Field
                    name="title"
                    label="Название задачи"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Название задачи"
                    autoComplete="title"
                    error={errors?.title}
                />

                <TextareaField
                    name="description"
                    label="Описание"
                    value={description}
                    rows="5"
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Описание"
                    error={errors?.description}
                    autoComplete="description"
                />

                <Checkbox
                    name="is_important"
                    text="Отметить как важная"
                    isChecked={isImportant}
                    onChange={handleChange}
                />
            </Form>
    )
}

export default CreateTaskForm;