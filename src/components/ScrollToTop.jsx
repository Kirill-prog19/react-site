import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollToTop() {
  // Получаем объект с информацией о текущем URL
    const { pathname } = useLocation();

    useEffect(() => {
    // Как только путь (pathname) изменился, прокручиваем окно в самый верх
        window.scrollTo(0, 0);
    }, [pathname]); // Эффект срабатывает при каждом изменении pathname

  // Компонент ничего не рендерит
    return null;
}