import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "./ArrowIcon";

const packages = [
  {
    title: "Планировочное решение",
    price: "1 000",
    result: "Выбрать планировку и понять, как использовать пространство.",
    includes: [
      "Обмеры и фото объекта, обмерный план",
      "Несколько вариантов планировки с выбором итогового",
      "Объёмно-пространственное решение",
    ],
  },
  {
    title: "Дизайн-проект «Лайт»",
    price: "4 800",
    result: "Увидеть интерьер на цветных эскизах и получить чертежи для ремонта.",
    includes: [
      "Планировка, концепция интерьера и общий коллаж",
      "Подбор основных материалов",
      "Цветные 3D-эскизы, 1–2 ракурса на помещение",
      "Полный комплект рабочих чертежей",
    ],
  },
  {
    title: "Полный дизайн-проект",
    price: "5 500",
    result: "Увидеть интерьер в деталях и получить спецификации материалов и мебели.",
    includes: [
      "Планировка и концепция интерьера",
      "Подбор и спецификации материалов и мебели",
      "Фотореалистичные 3D-визуализации",
      "Полный комплект рабочих чертежей",
    ],
  },
];

const serviceGroups = [
  {
    title: "Сопровождение ремонта",
    services: [
      {
        title: "Авторский надзор",
        price: "50 000 ₽/мес.",
        description: "Выезды на объект, проверка соответствия работ проекту, консультации строителей и корректировки чертежей при необходимости.",
      },
      {
        title: "Подбор и комплектация",
        price: "от 60 000 ₽/мес.",
        description: "Бюджет, подбор отделки, выезды с образцами, задания для подрядчиков и общение с исполнителями.",
      },
      {
        title: "Полный проект с надзором",
        price: "от 6 900 ₽/м²",
        description: "В карточке пакет с надзором на 3 месяца стоит 6 900 ₽/м², на 6 месяцев — 7 900 ₽/м². Срок и состав пакета нужно подтвердить.",
      },
    ],
  },
  {
    title: "Консультации",
    services: [
      {
        title: "Выбор квартиры перед покупкой",
        price: "15 000 ₽",
        description: "Сравнение планировок двух или трёх квартир и выбор варианта под ваши задачи.",
      },
      {
        title: "Интерьерная консультация",
        price: "6 000 ₽",
        description: "Два часа на разбор вашей ситуации, вопросы и рекомендации дизайнера.",
      },
    ],
  },
];

export function StudioPackages() {
  return (
    <section className="studio-packages" id="services" aria-labelledby="services-title">
      <header className="studio-packages__intro">
        <h2 id="services-title">Пакеты <br />и услуги</h2>
        <div>
          <p>Планировка, проект интерьера или сопровождение ремонта. Выберите объём работы под свою задачу.</p>
          <p className="studio-packages__note" id="service-price-note">
            Цены из карточек студии. Актуальность и условия для объектов меньше 50 м² уточняются.
          </p>
        </div>
      </header>

      <div className="studio-packages__grid" aria-describedby="service-price-note">
        {packages.map((item) => (
          <article className="package-offer" key={item.title}>
            <h3>{item.title}</h3>
            <p className="package-offer__price">{item.price} <span>₽/м²</span></p>
            <p className="package-offer__result">{item.result}</p>
            <details className="service-details">
              <summary aria-label={`Что входит — ${item.title}`}>
                <span className="service-details__summary">Что входит <ArrowIcon /></span>
              </summary>
              <ul>
                {item.includes.map((feature) => <li key={feature}>{feature}</li>)}
              </ul>
            </details>
          </article>
        ))}
      </div>

      <Link className="studio-packages__example" href="/project/baltiyskiy-99" aria-label="Смотреть пример проекта «Балтийский 99»">
        <Image
          src="/images/baltiyskiy/bedroom.webp"
          alt="Визуализация спальни с рабочим местом в проекте «Балтийский 99»"
          width="1800"
          height="1200"
          sizes="(max-width: 700px) 100vw, 42vw"
        />
        <div>
          <p className="studio-packages__example-title">Балтийский 99</p>
          <p>Визуализации, планировка и развёртка гостиной в одном проекте.</p>
          <span>Смотреть пример <ArrowIcon direction="diagonal" /></span>
        </div>
      </Link>

      <div className="studio-packages__extras">
        {serviceGroups.map((group) => (
          <section className="service-group" key={group.title}>
            <h3>{group.title}</h3>
            {group.services.map((service) => (
              <details className="service-details service-details--priced" key={service.title}>
                <summary>
                  <span className="service-details__summary">
                    <span>{service.title}</span>
                    <span className="service-details__price">{service.price}</span>
                    <ArrowIcon />
                  </span>
                </summary>
                <p>{service.description}</p>
              </details>
            ))}
          </section>
        ))}
      </div>
    </section>
  );
}
