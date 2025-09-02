function openWhatsApp(service) {
  const phone = "5583981093744"; // número com DDI + DDD
  let message =
    "Seja bem-vindo! Gostaria de mais informações sobre cuidados, passeios ou hospedagens de pets?";

  if (service === "gatos") {
    message =
      "Olá! Gostaria de saber mais sobre o serviço de Pet Sitting de Gatos 🐱";
  } else if (service === "caes") {
    message =
      "Olá! Gostaria de mais informações sobre o serviço de Pet Sitting de Cães 🐶";
  } else if (service === "hospedagem") {
    message =
      "Olá! Gostaria de saber mais sobre o serviço de Hospedagem Domiciliar de Cães ou Gatos 🏠";
  }

  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}
