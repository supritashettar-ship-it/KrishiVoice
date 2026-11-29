const $ = (id) => document.getElementById(id);

const translations = {
  "en-IN": {
    greeting: "Welcome to KrishiVoice. How can I help you with your grain storage today?",
    askRepeat: "Sorry, I could not hear that clearly. Please try again or type your message.",
    low: "Your entered readings indicate a lower storage risk. Continue regular checks and keep the grain dry.",
    medium: "Your entered readings indicate a moderate storage risk. Please inspect the grain, improve ventilation if safe, and check again soon.",
    high: "Your entered readings indicate a higher storage risk. Please inspect the grain for dampness, unusual smell or visible mould. Consider contacting a local agricultural expert.",
    invalid: "Please enter valid temperature and humidity readings before checking.",
    noSpeech: "Voice recognition is not available in this browser. You can type your message instead."
  },
  "kn-IN": {
    greeting: "ನಮಸ್ಕಾರ. ನಿಮ್ಮ ಧಾನ್ಯ ಸಂಗ್ರಹಣೆಗೆ ನಾನು ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?",
    askRepeat: "ಕ್ಷಮಿಸಿ, ಸ್ಪಷ್ಟವಾಗಿ ಕೇಳಿಸಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಹೇಳಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ.",
    low: "ನೀವು ನೀಡಿದ ಅಳತೆಗಳ ಪ್ರಕಾರ ಸಂಗ್ರಹಣೆಯ ಅಪಾಯ ಕಡಿಮೆ ಇದೆ. ಧಾನ್ಯವನ್ನು ಒಣವಾಗಿಡಿ ಮತ್ತು ನಿಯಮಿತವಾಗಿ ಪರಿಶೀಲಿಸಿ.",
    medium: "ನೀವು ನೀಡಿದ ಅಳತೆಗಳ ಪ್ರಕಾರ ಮಧ್ಯಮ ಅಪಾಯ ಇದೆ. ಧಾನ್ಯವನ್ನು ಪರಿಶೀಲಿಸಿ, ಸುರಕ್ಷಿತವಾಗಿದ್ದರೆ ಗಾಳಿಯಾಡುವಂತೆ ಮಾಡಿ ಮತ್ತು ಮತ್ತೆ ಪರಿಶೀಲಿಸಿ.",
    high: "ನೀವು ನೀಡಿದ ಅಳತೆಗಳ ಪ್ರಕಾರ ಹೆಚ್ಚಿನ ಅಪಾಯ ಇದೆ. ತೇವಾಂಶ, ಅಸಹಜ ವಾಸನೆ ಅಥವಾ ಬಣ್ಣ ಬದಲಾವಣೆಯಿದೆಯೇ ಪರಿಶೀಲಿಸಿ. ಸ್ಥಳೀಯ ಕೃಷಿ ತಜ್ಞರನ್ನು ಸಂಪರ್ಕಿಸಿ.",
    invalid: "ದಯವಿಟ್ಟು ಸರಿಯಾದ ತಾಪಮಾನ ಮತ್ತು ತೇವಾಂಶದ ಅಳತೆಗಳನ್ನು ನಮೂದಿಸಿ.",
    noSpeech: "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆ ಲಭ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು ಸಂದೇಶವನ್ನು ಟೈಪ್ ಮಾಡಿ."
  },
  "hi-IN": {
    greeting: "नमस्ते। आज मैं आपके अनाज के भंडारण में कैसे मदद कर सकता हूँ?",
    askRepeat: "माफ़ कीजिए, आवाज़ साफ़ नहीं सुनाई दी। कृपया दोबारा बोलें या टाइप करें।",
    low: "आपके दिए गए माप के अनुसार भंडारण का जोखिम कम है। अनाज को सूखा रखें और नियमित जाँच करें।",
    medium: "आपके दिए गए माप के अनुसार मध्यम जोखिम है। अनाज की जाँच करें, सुरक्षित हो तो हवा आने दें और जल्द दोबारा जाँच करें।",
    high: "आपके दिए गए माप के अनुसार जोखिम अधिक है। नमी, असामान्य गंध या फफूँद की जाँच करें और स्थानीय कृषि विशेषज्ञ से सलाह लें।",
    invalid: "कृपया जाँच से पहले सही तापमान और नमी का माप दर्ज करें।",
    noSpeech: "इस ब्राउज़र में आवाज़ पहचान उपलब्ध नहीं है। कृपया अपना संदेश टाइप करें।"
  }
};

let latestResult = null;
let recognition = null;
let isListening = false;

function currentLanguage() {
  return $("language").value;
}

function say(text) {
  if (!("speechSynthesis" in window)) {
    setStatus("Audio playback is not supported in this browser.");
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = currentLanguage();
  utterance.rate = 0.92;
  utterance.pitch = 1;
  window.speechSynthesis.speak(utterance);
}

function setStatus(message) {
  $("voiceStatus").textContent = message;
}

function setupRecognition() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    recognition = null;
    $("micButton").disabled = true;
    $("micButton").classList.add("disabled");
    $("micLabel").textContent = "Voice unavailable";
    setStatus(translations[currentLanguage()].noSpeech);
    return;
  }
  recognition = new SpeechRecognition();
  recognition.lang = currentLanguage();
  recognition.continuous = false;
  recognition.interimResults = true;
  recognition.maxAlternatives = 1;

  recognition.onstart = () => {
    isListening = true;
    $("micButton").classList.add("listening");
    $("micLabel").textContent = "Listening… tap to stop";
    setStatus("Listening. Speak naturally.");
  };

  recognition.onresult = (event) => {
    let finalText = "";
    let interimText = "";
    for (let i = event.resultIndex; i < event.results.length; i++) {
      const transcript = event.results[i][0].transcript;
      if (event.results[i].isFinal) finalText += transcript;
      else interimText += transcript;
    }
    $("farmerInput").value = finalText || interimText;
    if (finalText) {
      setStatus("I heard: “" + finalText + "”");
    }
  };

  recognition.onerror = (event) => {
    const message = event.error === "no-speech"
      ? translations[currentLanguage()].askRepeat
      : "Voice input issue: " + event.error + ". Please try again or type.";
    setStatus(message);
  };

  recognition.onend = () => {
    isListening = false;
    $("micButton").classList.remove("listening");
    $("micLabel").textContent = "Tap to speak";
  };
}

function startListening() {
  if (!recognition) {
    setStatus(translations[currentLanguage()].noSpeech);
    return;
  }
  if (isListening) {
    recognition.stop();
    return;
  }
  recognition.lang = currentLanguage();
  $("farmerInput").value = "";
  try {
    recognition.start();
  } catch (error) {
    setStatus("Microphone is busy. Please wait and try again.");
  }
}

function getRisk(temperature, humidity, signs) {
  let score = 0;
  if (humidity >= 80) score += 2;
  else if (humidity >= 70) score += 1;
  if (temperature >= 35) score += 2;
  else if (temperature >= 30) score += 1;
  if (signs.damp) score += 3;
  if (signs.smell) score += 3;
  if (signs.colour) score += 3;
  if (signs.pest) score += 1;

  if (score >= 5) return "High";
  if (score >= 2) return "Medium";
  return "Low";
}

function collectData() {
  const temperature = Number($("temperature").value);
  const humidity = Number($("humidity").value);
  const days = Number($("daysStored").value);
  if ($("temperature").value === "" || $("humidity").value === "" ||
      !Number.isFinite(temperature) || !Number.isFinite(humidity) ||
      temperature < -10 || temperature > 70 || humidity < 0 || humidity > 100 ||
      !Number.isFinite(days) || days < 0) {
    throw new Error("Please enter temperature from -10 to 70°C, humidity from 0 to 100%, and valid storage days.");
  }
  return {
    grain: $("grainType").value,
    temperature,
    humidity,
    days,
    signs: {
      damp: $("dampSign").checked,
      smell: $("smellSign").checked,
      colour: $("colourSign").checked,
      pest: $("pestSign").checked
    }
  };
}

function recommendationsFor(risk, data) {
  const tips = [];
  if (risk === "Low") {
    tips.push("Continue checking the storage area regularly.");
    tips.push("Keep grain dry and containers clean.");
    tips.push("Use a suitable, sealed storage container where appropriate.");
  } else if (risk === "Medium") {
    tips.push("Inspect a small grain sample for moisture, insects and unusual smell.");
    tips.push("Check for leaks and improve ventilation if it is safe to do so.");
    tips.push("Recheck temperature and humidity soon.");
  } else {
    tips.push("Inspect the grain carefully for dampness, mould and unusual smell.");
    tips.push("Separate visibly affected grain where safe; avoid consuming mouldy grain.");
    tips.push("Contact a local agriculture officer or storage expert for advice.");
  }
  if (data.signs.pest) tips.push("Look for insect activity and seek locally appropriate pest-management advice.");
  return tips;
}

function resultMessage(risk) {
  return translations[currentLanguage()][risk.toLowerCase()];
}

function renderResult(data, risk, tips) {
  const badge = $("riskBadge");
  badge.textContent = risk + " risk";
  badge.className = "risk-badge " + risk.toLowerCase();
  $("resultTemp").textContent = data.temperature + " °C";
  $("resultHumidity").textContent = data.humidity + " %";
  $("resultGrain").textContent = data.grain;
  $("resultSummary").textContent = resultMessage(risk);
  const list = $("recommendations");
  list.innerHTML = "";
  tips.forEach((tip) => {
    const item = document.createElement("li");
    item.textContent = tip;
    list.appendChild(item);
  });
}

function saveHistory(data, risk) {
  const record = {
    grain: data.grain,
    risk,
    temperature: data.temperature,
    humidity: data.humidity,
    time: new Date().toLocaleString()
  };
  const history = JSON.parse(localStorage.getItem("krishivoice-history") || "[]");
  history.unshift(record);
  localStorage.setItem("krishivoice-history", JSON.stringify(history.slice(0, 6)));
  renderHistory();
}

function renderHistory() {
  const history = JSON.parse(localStorage.getItem("krishivoice-history") || "[]");
  const list = $("historyList");
  list.innerHTML = "";
  if (!history.length) {
    list.innerHTML = '<p class="muted">No checks yet. Your recent checks will appear here.</p>';
    return;
  }
  history.forEach((item) => {
    const row = document.createElement("div");
    row.className = "history-item";
    const left = document.createElement("div");
    const name = document.createElement("strong");
    name.textContent = item.grain + " · " + item.risk + " risk";
    const date = document.createElement("span");
    date.textContent = item.time;
    left.append(name, date);
    const right = document.createElement("span");
    right.className = "history-risk";
    right.textContent = item.temperature + "°C / " + item.humidity + "%";
    row.append(left, right);
    list.appendChild(row);
  });
}

function analyseStorage() {
  try {
    const data = collectData();
    const risk = getRisk(data.temperature, data.humidity, data.signs);
    const tips = recommendationsFor(risk, data);
    latestResult = { data, risk, tips };
    renderResult(data, risk, tips);
    saveHistory(data, risk);
    setStatus("Assessment complete. Check the recommendations below.");
    say(resultMessage(risk));
  } catch (error) {
    setStatus(error.message);
    say(translations[currentLanguage()].invalid);
  }
}

function parseVoiceForReadings(text) {
  const lower = text.toLowerCase();
  const tempMatch = lower.match(/(-?\d+(?:\.\d+)?)\s*(?:degree|degrees|celsius|°c|c\b)/);
  const humidityMatch = lower.match(/(\d+(?:\.\d+)?)\s*(?:percent|per cent|%)/);
  if (tempMatch) $("temperature").value = tempMatch[1];
  if (humidityMatch) $("humidity").value = humidityMatch[1];
  if (/\b(rice|akki)\b/i.test(lower)) $("grainType").value = "Rice";
  if (/\b(wheat|गेहूं|ಗೋಧಿ)\b/i.test(lower)) $("grainType").value = "Wheat";
  if (/\b(maize|corn)\b/i.test(lower)) $("grainType").value = "Maize";
  if (/\b(damp|wet|moist|ತೇವ|गीला)\b/i.test(text)) $("dampSign").checked = true;
  if (/\b(smell|smelly|musty|ವಾಸನೆ|गंध)\b/i.test(text)) $("smellSign").checked = true;
  if (/\b(mould|mold|discolour|color change|ಬಣ್ಣ|फफूंद)\b/i.test(text)) $("colourSign").checked = true;
  if (/\b(insect|pest|bug|ಹುಳು|कीड़े)\b/i.test(text)) $("pestSign").checked = true;
}

$("micButton").addEventListener("click", startListening);
$("analyseButton").addEventListener("click", analyseStorage);
$("clearButton").addEventListener("click", () => {
  $("farmerInput").value = "";
  $("voiceStatus").textContent = "Message cleared. You can speak or type again.";
});
$("farmerInput").addEventListener("change", (event) => parseVoiceForReadings(event.target.value));
$("farmerInput").addEventListener("blur", (event) => parseVoiceForReadings(event.target.value));
$("language").addEventListener("change", () => {
  setupRecognition();
  setStatus("Language changed. " + translations[currentLanguage()].greeting);
});
$("speakResult").addEventListener("click", () => {
  if (!latestResult) {
    setStatus("Please complete a storage check first.");
    return;
  }
  say(resultMessage(latestResult.risk) + " " + latestResult.tips.join(" "));
});
$("stopSpeech").addEventListener("click", () => {
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
});
$("clearHistory").addEventListener("click", () => {
  localStorage.removeItem("krishivoice-history");
  renderHistory();
});

setupRecognition();
renderHistory();
setStatus(translations[currentLanguage()].greeting);
