import { FaCube } from "react-icons/fa6";

export default function Header() {
  return (
    <nav class="navbar navbar-expand-lg border-bottom mb-3">
      <div class="container">
        <a
          class="navbar-brand logo fs-2 text-secondary d-flex gap-3 align-items-center"
          href="#"
        >
          <FaCube />
          Cube.Co
        </a>
      </div>
    </nav>
  );
}
