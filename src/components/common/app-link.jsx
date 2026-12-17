import { useHistory } from 'react-router-dom';

require('./app-link.less');

/**
 * If component has "href" prop, when user clicks on a link:
 * 1) new page state will be pushed to the router
 * 2) or new page will be opened in new tab if Command or Ctrl key were pressed
 *
 * If component has only onClick prop, it will be invoked on a link click.
 */
export default function AppLink({ href, onClick, children }) {
  const history = useHistory();

  function handleClick(e) {
    if (e && (e.ctrlKey || e.metaKey) && href) {
      // Allow default link behaviour when user opens it with Command or Ctrl key pressed.
      return;
    }

    if (e) {
      e.preventDefault();
    }

    if (href) {
      history.push(href);
      return;
    }

    if (onClick) {
      onClick();
    }
  }

  return (
    <a href={href} onClick={handleClick} className='app-link'>
      {children}
    </a>
  );
}