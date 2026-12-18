import ProfilInfo from "../components/ProfilInfo";
import KontactInfo from "../components/KontactInfo";
import MeldDigUd from "../components/MeldDigUd";

export default function MinProfil({ memberId, setMemberId }) {
  return (
    <>
      <h1 className="text-(--color-sort) italic pl-16 pt-8">Min profil</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start px-4 sm:px-8 lg:px-16 py-8">
        <ProfilInfo memberId={memberId} />
        <KontactInfo memberId={memberId} />
      </div>
      <MeldDigUd memberId={memberId} setMemberId={setMemberId} />
    </>
  );
}
