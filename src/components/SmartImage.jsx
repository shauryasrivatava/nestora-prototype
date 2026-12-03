import { useEffect, useState } from 'react';

export default function SmartImage({ src, fallback, alt, ...rest }) {
  const [current, setCurrent] = useState(src);

  useEffect(() => { setCurrent(src); }, [src]);

  return (
    <img
      {...rest}
      src={current}
      alt={alt}
      onError={() => {
        if (fallback && current !== fallback) setCurrent(fallback);
      }}
    />
  );
}
