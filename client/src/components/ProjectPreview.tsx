interface Props {
  title: string;
  explaination: string;
  imagesrc?: string;
}

export default function ProjectPreview(props: Props) {
  return (
    <article>
      {props.imagesrc ? (
        <img src={props.imagesrc} alt={props.title + " Image"} />
      ) : null}
      <h3>{props.title}</h3>
      <p>{props.explaination}</p>
    </article>
  );
}
