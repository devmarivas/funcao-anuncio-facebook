const anuncio1 = {
  anunciante: "Marivas",
  anuncioAtivo: true,
  diasNoAr: 30,
  impressoes: 1500
};

const anuncio2 = {
  anunciante: "Laura",
  anuncioAtivo: true,
  diasNoAr: 30,
  impressoes: 500
};

const anuncio3 = {
  anunciante: "Bruno",
  anuncioAtivo: false,
  diasNoAr: 100,
  impressoes: 0
};

function analisarAnuncio(anuncio) {
  if (anuncio.anuncioAtivo && anuncio.diasNoAr > 20 && anuncio.impressoes > 1000) {
    return "Alta chance de estar escalado";
  } else if (anuncio.anuncioAtivo && anuncio.diasNoAr > 20 && anuncio.impressoes < 1000) {
    return "Rodando mas sem tração";
  } else if (anuncio.anuncioAtivo && anuncio.diasNoAr <= 20) {
    return "Ainda em fase de aprendizado";
  } else {
    return "Anúncio pausado";
  }
}

function exibirRelatorio(anuncio) {
  const status = analisarAnuncio(anuncio);
  console.log(`Anunciante: ${anuncio.anunciante}`);
  console.log(`Dias no ar: ${anuncio.diasNoAr}`);
  console.log(`Impressões: ${anuncio.impressoes}`);
  console.log(`Status: ${status}`);
}

exibirRelatorio(anuncio1);
exibirRelatorio(anuncio2);
exibirRelatorio(anuncio3);