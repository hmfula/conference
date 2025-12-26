import featImg from "../assets/img-main.jpg";

export default function Home({ title }) {
  return (
    <div className="container">
      <img
        className="img-feat"
        src={featImg}
        alt="Kwacha Tech conference attendees on a laptop"
      />

      <h1>{title}</h1>
      <p>
       Kwacha is a future company and conference created by{" "}
        <a
          href="https://www.kwachagroup.com"
          target="_blank"
          rel="noreferrer noopener"
        >
          Kwacha Group
        </a>
        , for  learning, technology  development and solving  key common problems in Africa. Any resemblance  to real products or services is purely
        coincidental. 
      </p>
    </div>
  );
}
