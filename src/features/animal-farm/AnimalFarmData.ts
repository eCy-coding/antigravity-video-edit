export interface Character {
  name: string;
  description: string;
  allegory: string;
}

export interface Commandment {
  original: string;
  translated: string;
}

export interface AnimalFarmContent {
  title: string;
  author: string;
  summary: string;
  sevenCommandments: Commandment[];
  characters: Character[];
  themes: string[];
}

export const animalFarmData: AnimalFarmContent = {
  title: "Hayvan Çiftliği",
  author: "George Orwell",
  summary: `Hayvan Çiftliği, George Orwell'in 1945'te yayınlanan, Stalinizm eleştirisi olan alegorik bir romanıdır. Kitap, bir çiftlikteki hayvanların, sahipleri Bay Jones'u kovup kendi yönetimlerini kurmalarını, ancak zamanla domuzların liderliğinde kurulan bu yeni düzenin, eskisinden daha baskıcı bir diktatörlüğe dönüşmesini konu alır. "Bütün hayvanlar eşittir ama bazı hayvanlar diğerlerinden daha eşittir" cümlesiyle hafızalara kazınan eser, devrimlerin nasıl yozlaşabileceğini ustalıkla anlatır.`,
  sevenCommandments: [
    { original: "Whatever goes upon two legs is an enemy.", translated: "İki bacak üzerinde yürüyen herkes düşmandır." },
    { original: "Whatever goes upon four legs, or has wings, is a friend.", translated: "Dört bacak üzerinde yürüyen ya da kanatları olan herkes dosttur." },
    { original: "No animal shall wear clothes.", translated: "Hiçbir hayvan giysi giymeyecektir." },
    { original: "No animal shall sleep in a bed.", translated: "Hiçbir hayvan yatakta uyumayacaktır." },
    { original: "No animal shall drink alcohol.", translated: "Hiçbir hayvan alkol almayacaktır." },
    { original: "No animal shall kill any other animal.", translated: "Hiçbir hayvan başka bir hayvanı öldürmeyecektir." },
    { original: "All animals are equal.", translated: "Bütün hayvanlar eşittir." }
  ],
  characters: [
    {
      name: "Napoleon",
      description: "Çiftliğin lideri haline gelen sert ve kurnaz domuz.",
      allegory: "Josef Stalin"
    },
    {
      name: "Snowball",
      description: "Napoleon'un rakibi olan, zeki ve enerjik domuz.",
      allegory: "Leon Troçki"
    },
    {
      name: "Old Major",
      description: "Hayvanlara isyan fikrini aşılayan yaşlı domuz.",
      allegory: "Karl Marx / Vladimir Lenin"
    },
    {
      name: "Boxer",
      description: "Sadık, çalışkan ama saf bir at.",
      allegory: "İşçi sınıfı"
    },
    {
      name: "Squealer",
      description: "Napoleon'un sözcüsü, propagandacı domuz.",
      allegory: "Propaganda mekanizması / Vyaçeslav Molotov"
    }
  ],
  themes: [
    {
      name: "Yozlaşma",
      description: "Gücün mutlak güce dönüşmesi ve liderlerin ideallerinden sapması."
    },
    {
      name: "Propaganda",
      description: "Dilin manipülasyonu yoluyla kitlelerin kontrol edilmesi."
    },
    {
      name: "Sınıf Farklılıkları",
      description: "Eşitlik vaadiyle kurulan düzende yeni sınıfların ortaya çıkması."
    }
  ].map(t => `${t.name}: ${t.description}`)
};
