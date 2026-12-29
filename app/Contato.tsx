const email = "gestao.maker.comercial@gmail.com"

export default function Contato() {
  return <a style={{ overflowWrap: "anywhere" }} href={"mailto:" + email}>{email}</a>
}
