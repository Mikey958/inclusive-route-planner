export interface RouteStopDetail {
  readonly name: string;
  readonly address: string;
  readonly description: string;
  readonly placeType: string;
  readonly distanceFromPrevious: string;
  readonly workingHours: string;
  readonly cost: string;
  readonly accessibility: string;
  readonly expanded: boolean;
}

export const routeDetail = {
  title: 'Исторический пеший маршрут',
  description:
    'Пройдите от Исторического сквера до Храма на Крови. По пути — городские памятники, старинные дома и музеи.',
  imageUrl: '/assets/images/history.png',
  imageAlt: 'Фасад исторического здания в Екатеринбурге',
  distance: 'Около 2,7 км',
  stopsCount: 8,
  author: 'команда Умного города',
  accessibilityNotice: 'Доступность для людей с ограниченными возможностями не проверена',
  mapScriptUrl:
    'https://api-maps.yandex.ru/services/constructor/1.0/js/?um=constructor%3A02680ee6bec88a5a37b8b3c6d4fcb3cdee7858a28654922e3cbfd13f97bba41c&width=100%25&height=100%25&lang=ru_RU&scroll=true',
  mapLink:
    'https://yandex.ru/maps/?um=constructor%3A02680ee6bec88a5a37b8b3c6d4fcb3cdee7858a28654922e3cbfd13f97bba41c&source=constructorLink',
  stops: [
    {
      name: 'Исторический сквер',
      address: 'ул. Воеводина, 5',
      description: 'Начните прогулку в Историческом сквере.',
      placeType: 'Музей',
      distanceFromPrevious: 'Около 230 м',
      workingHours: 'Нет данных',
      cost: 'Нет данных',
      accessibility: 'Нет данных',
      expanded: false,
    },
    {
      name: 'Исторический сквер',
      address: 'ул. Воеводина, 5',
      description: 'Начните прогулку в Историческом сквере.',
      placeType: 'Музей',
      distanceFromPrevious: 'Около 230 м',
      workingHours: 'Нет данных',
      cost: 'Нет данных',
      accessibility: 'Нет данных',
      expanded: false,
    },
    {
      name: 'Исторический сквер',
      address: 'ул. Воеводина, 5',
      description: 'Начните прогулку в Историческом сквере.',
      placeType: 'Музей',
      distanceFromPrevious: 'Около 230 м',
      workingHours: 'Нет данных',
      cost: 'Нет данных',
      accessibility: 'Нет данных',
      expanded: true,
    },
  ] satisfies readonly RouteStopDetail[],
} as const;
