export default function IllustrationFrame({ caption, children }) {
  return (
    <figure className="illustration">
      {caption && <figcaption className="illustration-caption">{caption}</figcaption>}
      {children}
    </figure>
  );
}
