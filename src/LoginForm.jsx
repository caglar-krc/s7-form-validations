import { useEffect, useState } from "react";

// bu fonksiyon, parametre olarak aldığı email geçerliyse true, değilse false döner
function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.toLowerCase());
}

const initialForm = {
  email: "",
  password: "",
  terms: false,
};

const initialErrors = {
  email: false,
  password: false,
  terms: false,
};

const errorMessages = {
  email: "Geçerli bir email adresi yaz",
  password: "Şifre en az 4 karakterden oluşmalı",
};




export default function LoginForm() {
  const [formData, setFormData] = useState(initialForm);

  const [errors, setErrors] = useState(initialErrors)
  const [isValid, setIsValid] = useState(false)




  const handleChange = (event) => {
    let { name, value, type } = event.target;
    value = type === "checkbox" ? event.target.checked : value;
    if (name === "email") {
      setErrors({ ...errors, email: !validateEmail(value) })
    }
    else if (name === "password") {
      setErrors({ ...errors, password: value.length < 4 })
    }
    else if (name === "terms") {
      setErrors({ ...errors, terms: !value })
    }
    setFormData({ ...formData, [name]: value });
  };



  useEffect(() => {
    const NotError = !errors.email && !errors.password && !errors.terms;
    const allCheck =

      formData.email.length > 0 &&
      formData.password.length > 0 &&
      formData.terms === true;
    setIsValid(NotError && allCheck)
  }, [errors, formData])



  function handleSubmit(event) {
    event.preventDefault();
    console.log(formData);
  }


  return (
    <div className="form">
      <h1>Kayıt ol</h1>
      <form onSubmit={handleSubmit}>
        { }
        <label className={"form-input-line" + (errors.email ? " hasError" : "")} data-testid="email-label">
          <span className="form-label">Email</span>
          <input
            className="form-input"
            name="email"
            onChange={handleChange}
            value={formData.email}
            data-testid="email"
            type="text"
          />

          {errors.email && (
            <span className="error-message" role="email-error">
              {errorMessages.email}
            </span>
          )}

        </label>

        <label data-testid="password-label" className={"form-input-line" + (errors.password ? " hasError" : "")}>
          <span className="form-label">Şifre</span>
          <input
            className="form-input"
            name="password"
            onChange={handleChange}
            value={formData.password}
            data-testid="password"
            type="password"
          />

          {errors.password && (
            <span className="error-message" role="password-error">
              {errorMessages.password}
            </span>
          )}
        </label>

        <label className={"form-ch-line" + (errors.terms ? " hasError" : "")}>
          <input
            type="checkbox"
            name="terms"
            data-testid="terms"
            checked={formData.terms}
            onChange={handleChange}
          />
          <span className="ch-label">Kullanım koşullarını kabul ediyorum.</span>
        </label>

        <button className="send-button" data-testid="send" disabled={!isValid}>
          Gönder
        </button>
      </form>
    </div>
  );
}
