import React from "react";

export default function Press({ block, dataBinding }) {
  return (
    <section
      className="press container"
      data-cms-bind={dataBinding}
      id={block.anchor}
    >
      <h1>{block.title}</h1>
      <p className="press-intro">{block.text}</p>
      <ul className="press-resources">
        {(block.resources || []).map((resource) => (
          <li className="press-resource" key={resource.file}>
            <h2 className="press-resource-title">{resource.title}</h2>
            <div className="press-resource-preview">
              <img
                src={resource.file}
                alt={resource.title}
                loading="lazy"
                style={{ width: "100%", height: "100%" }}
              />
            </div>
            <a
              className="press-download"
              href={encodeURI(resource.file)}
              download
              aria-label={`${resource.title} herunterladen`}
            >
              <i className="fa-solid fa-download" aria-hidden="true"></i>
              Download
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
