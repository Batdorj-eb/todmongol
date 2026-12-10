import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Нууцлал" };

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Нууцлалын бодлого"
      crumb="Нууцлал"
      sections={[
        ["Тойм", "Таны нэр, имэйл, утсыг зөвхөн захиалга, мэдээлэл, хариу илгээхэд ашиглана. Борлуулахгүй."],
        ["Юунд хэрэглэх вэ", "Цаг баталгаажуулах, сануулга явуулах, асуултад хариулах, захиалсан зөвлөгөөг илгээх."],
        ["Хадгалах хугацаа", "Нэр, имэйл, утас, зурвасыг захиалга эсвэл харилцаа дуустал хадгална."],
      ]}
    />
  );
}
