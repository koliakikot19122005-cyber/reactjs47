import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';

const validationSchema = Yup.object({
name: Yup.string()
.min(2, 'Ім’я повинно містити мінімум 2 символи')
.required('Ім’я обов’язкове'),

email: Yup.string()
.email('Введіть коректний email')
.required('Email обов’язковий'),

password: Yup.string()
.min(6, 'Пароль повинен містити мінімум 6 символів')
.required('Пароль обов’язковий'),
});

const BasicForm = () => {
const handleSubmit = (values, { setSubmitting, resetForm }) => {
console.log('Дані форми:', values);

alert(
`Форму відправлено!\nІм’я: ${values.name}\nEmail: ${values.email}`
);

setSubmitting(false);
resetForm();
};

return (
<div className="form-card">
<h1>Реєстраційна форма</h1>

<p>
Це форма, створена з використанням Formik та Yup для валідації даних.
</p>

<Formik
initialValues={{
name: '',
email: '',
password: '',
}}
validationSchema={validationSchema}
onSubmit={handleSubmit}
>
{({ isSubmitting }) => (
<Form className="form">
<label htmlFor="name">Ім’я</label>
<Field
id="name"
type="text"
name="name"
placeholder="Введіть ім’я"
aria-label="Ім’я"
/>
<ErrorMessage name="name" component="div" className="error" />

<label htmlFor="email">Email</label>
<Field
id="email"
type="email"
name="email"
placeholder="Введіть email"
aria-label="Email"
/>
<ErrorMessage name="email" component="div" className="error" />

<label htmlFor="password">Пароль</label>
<Field
id="password"
type="password"
name="password"
placeholder="Введіть пароль"
aria-label="Пароль"
/>
<ErrorMessage name="password" component="div" className="error" />

<button type="submit" disabled={isSubmitting}>
{isSubmitting ? 'Відправлення...' : 'Відправити'}
</button>
</Form>
)}
</Formik>
</div>
);
};

export default BasicForm;