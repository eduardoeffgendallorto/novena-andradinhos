export interface Pessoa {
  nome: string;
  foto: string;
  texto: string;
}

export interface Grupo {
  nome: string;
  id: string;
  pessoas: Pessoa[];
}

export const familia: Grupo[] = [
  {
    "nome": "Irmãs",
    "id": "irmas",
    "pessoas": [
      {
        "nome": "Cristina",
        "foto": "cristina.jpg",
        "texto": "Acolhe como ninguém e cuida de tudo com organização e muito trabalho. Ama trabalhar… e gastar também!"
      },
      {
        "nome": "Ana Paula",
        "foto": "ana-paula.jpg",
        "texto": "Nossa manager do hotel e artista da família. Com sua alegria, é luz por onde passa."
      },
      {
        "nome": "Andreia",
        "foto": "andreia.jpg",
        "texto": "Trabalhadora, fervorosa e chocólatra de carteirinha. Até o smash que ela erra no beach tennis vira alegria."
      },
      {
        "nome": "Cláudia (Cacau)",
        "foto": "claudia.jpg",
        "texto": "Coração puro, cheia de amor pela família. Com seus sabonetes, espalha carinho e cheirinho bom."
      }
    ]
  },
  {
    "nome": "Agregados",
    "id": "agregados",
    "pessoas": [
      {
        "nome": "Tii",
        "foto": "tii.jpg",
        "texto": "Família de verdade, sempre com um carinho pra dar e uma mão pra ajudar."
      },
      {
        "nome": "Moranguinho",
        "foto": "moranguinho.jpg",
        "texto": "Trabalhador, atleta e vaidoso na medida. E, acima de tudo, verdadeiro."
      },
      {
        "nome": "Edivalzinho",
        "foto": "edivalzinho.jpg",
        "texto": "Honesto, trabalhador e de coração bom. Protege e é leal a quem ama."
      }
    ]
  },
  {
    "nome": "Primos",
    "id": "primos",
    "pessoas": [
      {
        "nome": "Laura",
        "foto": "laura.jpg",
        "texto": "Delicada e acolhedora, distribui carinho e vive a fé junto da família."
      },
      {
        "nome": "Lívia",
        "foto": "livia.jpg",
        "texto": "A mais linda do mundo! Amorosa, cuidadora e divertida, enche a casa de alegria."
      },
      {
        "nome": "Mafe",
        "foto": "mafe.jpg",
        "texto": "Doce, delicada e família. E ainda fez o melhor casamento de 2026 que eu fui!"
      },
      {
        "nome": "Vinícius",
        "foto": "vinicius.jpg",
        "texto": "Marketeiro dinâmico e trabalhador, que põe o coração em tudo o que faz."
      },
      {
        "nome": "Ana Clara",
        "foto": "ana-clara.jpg",
        "texto": "Carinhosa, amorosa e cheia de fé. E com trilha sonora garantida: é fã da Ana Castela!"
      },
      {
        "nome": "Iago",
        "foto": "iago.jpg",
        "texto": "Voa como piloto, encanta como cantor e mantém os pés no chão: humilde, carinhoso e família."
      },
      {
        "nome": "Lucas Márcio",
        "foto": "lucas-marcio.jpg",
        "texto": "Esportista e trabalhador. Com ele, esforço nunca falta."
      },
      {
        "nome": "Millany",
        "foto": "millany.jpg",
        "texto": "Nutricionista carinhosa, sempre junto da família e muito, muito amada."
      },
      {
        "nome": "Rafael",
        "foto": "rafael.jpg",
        "texto": "Inteligente e de coração bom. Coleciona bitcoin, só não peçam pra ele fazer o front-end!"
      },
      {
        "nome": "Raquel",
        "foto": "raquel.jpg",
        "texto": "Nossa Chiquinha: mãezona, de fé e família. E ainda é a profissional do beach tennis da casa!"
      },
      {
        "nome": "Davi",
        "foto": "davi.jpg",
        "texto": "O havaiano da família: bilíngue, do motocross e dos bichos exóticos. Vem aí um grande biólogo e cientista!"
      },
      {
        "nome": "Júlia",
        "foto": "julia.jpg",
        "texto": "Delicada, dedicada e de muita fé. Pra gente, é a melhor endodontista que existe."
      },
      {
        "nome": "Tereza",
        "foto": "tereza.jpg",
        "texto": "Delicada igual à mãe, amorosa, de fé e apaixonada por cavalos."
      },
      {
        "nome": "Victor",
        "foto": "victor.jpg",
        "texto": "Coração bom, alegre e muito família. É o nosso vaqueiro, que espalha felicidade por onde passa."
      }
    ]
  }
];

export const totalPessoas = familia.reduce((total, grupo) => total + grupo.pessoas.length, 0);

export function fotoUrl(foto: string) {
  return `${import.meta.env.BASE_URL}fotos/${foto}`;
}
