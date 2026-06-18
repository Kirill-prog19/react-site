import styles from './yandexmap.module.css'
import { YMaps, Map, Placemark } from 'react-yandex-maps'
import { useRef } from 'react'
// import { useRef, useEffect, useCallback, useState } from 'react'
// import { useClickOutside } from '@mantine/hooks'

const YandexMap = () => {

    const mapRef = useRef(null);

    const onMapLoad = () => {
    // Проверяем, что карта и инстанс API доступны
    if (mapRef.current && mapRef.current.behaviors) {
      // Отключаем зум колесиком и двойным кликом при старте
        mapRef.current.behaviors.disable(['scrollZoom', 'dblClickZoom']);

      // Добавляем обработчик клика по карте
        mapRef.current.events.add('click', () => {
        // Включаем поведения при клике
            if (!mapRef.current.behaviors.isEnabled('scrollZoom')) {
                mapRef.current.behaviors.enable(['scrollZoom', 'dblClickZoom']);
            }
        });
    }
};

    // const mapRef = useRef(null);
    // const [zoomEnabled, setZoomEnabled] = useState(false);
    // const mapContainerRef = useClickOutside(() => setZoomEnabled(false));

    // const onMapLoad = useCallback(() => {
    //     if (mapRef.current) {
    //         if (!zoomEnabled) {
    //             mapRef.current.behaviors.disable('scrollZoom');
    //         } else {
    //         mapRef.current.behaviors.enable('scrollZoom');
    //     }

    //     const handleMapClick = () => {
    //         if (!zoomEnabled) {
    //             setZoomEnabled(true);
    //             mapRef.current.behaviors.enable('scrollZoom');
    //         }
    //     };
    //     mapRef.current.events.add('click', handleMapClick);
    //     }
    // }, [zoomEnabled]);

    // useEffect(() => {
    //     if (mapRef.current) {
    //         if (zoomEnabled) {
    //         mapRef.current.behaviors.enable('scrollZoom');
    //     } else {
    //         mapRef.current.behaviors.disable('scrollZoom');
    //     }
    //     }
    // }, [zoomEnabled]);

    return (
        <section className={styles.section}>

        
        <YMaps query={{ apikey: 'd130c78e-1f69-481c-a6a2-f3198cd9f903', lang: 'ru_RU' }}>
        <div style={{ width: '1120px', height: '700px' }}>
        <Map instanceRef={mapRef} onLoad={onMapLoad} className={styles.map} defaultState={{ center: [59.925173, 30.335299], zoom: 16 }}>

        <Placemark 
            geometry={[59.925173, 30.335299]} // Координаты метки
            properties={{
              iconCaption: 'Kern', // Текст под иконкой
              balloonContent: 'hello' // Текст в балуне (облачке)
            }}
            options={{
              preset: 'islands#blueCircleDotIconWithCaption' // Стиль иконки
            }}
            modules={['geoObject.addon.balloon', 'geoObject.addon.hint']} // Подключаем модули для балуна
        />
        </Map>
        </div>
        
        </YMaps>
        
        </section>
        


    )
}

export default YandexMap