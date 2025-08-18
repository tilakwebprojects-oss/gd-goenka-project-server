import HeaderThree from "@/components/headerThree/HeaderThree";

export default async function RootLayout({ children }) {
  return (
    <>
      <HeaderThree />
      {children}
    </>
  );
}
