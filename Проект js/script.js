const advices = [
    "Профилактика — это лекарство, которое не нужно глотать.",
    "Твое тело — это храм, а не склад для вредных привычек.",
    "Лучшее лекарство — это забота, внимание и немного движения.",
    "Не игнорируй шепот тела — потом оно закричит.",
    "Здоровье — это не всё, но всё без здоровья — ничто.",
];

    function giveAdvice() {
      const randomIndex = Math.floor(Math.random() * advices.length);
      document.getElementById("advice").textContent = advices[randomIndex];
    }