import { useEffect, useState } from 'react';
import { BackHandler, Platform } from 'react-native';
import { assessments, type Assessment } from './assessments';

export type Tab = 'home' | 'assessments' | 'saved';
interface Page {
  tab: Tab;
  guide?: Assessment;
}

function readPage(): Page {
  if (Platform.OS !== 'web') return { tab: 'home' };
  const [name, id] = window.location.hash.slice(1).split('/');
  const tab = name === 'assessments' || name === 'saved' ? name : 'home';
  return { tab, guide: assessments.find((item) => item.id === id) };
}

export function usePage() {
  const [page, setPage] = useState(readPage);

  function go(tab: Tab, guide?: Assessment) {
    if (Platform.OS === 'web') {
      const hash = '#' + tab + (guide ? '/' + guide.id : '');
      window.history.pushState({ from: page.tab }, '', hash);
    }
    setPage({ tab, guide });
  }

  function back() {
    if (Platform.OS === 'web' && window.history.state?.from === page.tab) {
      window.history.back();
    } else {
      go(page.tab);
    }
  }

  useEffect(() => {
    if (Platform.OS === 'web') {
      const sync = () => setPage(readPage());
      window.addEventListener('popstate', sync);
      return () => window.removeEventListener('popstate', sync);
    }
    const listener = BackHandler.addEventListener('hardwareBackPress', () => {
      if (!page.guide && page.tab === 'home') return false;
      setPage({ tab: page.guide ? page.tab : 'home' });
      return true;
    });
    return () => listener.remove();
  }, [page]);

  return { ...page, go, back };
}
