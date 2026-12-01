export function PhoneCharacterCredit({ showBullet = false }: { showBullet?: boolean }) {
  return (
    <>
      <a
        className="underline"
        href="https://sketchfab.com/3d-models/sas-cs2-agent-model-blue-7f18aaccd0ee4694a36646101a12339e"
      >
        SAS Blue by 6lucius
      </a>
      {" · "}
      <a
        className="underline"
        href="https://sketchfab.com/3d-models/rifle-awp-weapon-model-cs2-23ad3d7fb46b40e59cab7937654e2691"
      >
        AWP by 6lucius
      </a>
      {" · "}
      <a
        className="underline"
        href="https://sketchfab.com/3d-models/de-dust2-cs-map-056008d59eb849a29c0ab6884c0c3d87"
      >
        de_dust2 by vrchris
      </a>
      {" · "}
      <a className="underline" href="https://creativecommons.org/licenses/by/4.0/">
        CC BY 4.0
      </a>
      {" · Adapted"}
      {showBullet && (
        <>
          {" · "}
          <a
            className="underline"
            href="https://sketchfab.com/3d-models/bullet-65x55mm-swedish-1505cd12782b4bd99bc7b0644997ebe2"
          >
            Bullet by Wieleb
          </a>
          {" · "}
          <a className="underline" href="https://creativecommons.org/licenses/by-nc/4.0/">
            CC BY-NC 4.0
          </a>
          {" · Appearance adapted"}
        </>
      )}
    </>
  );
}
