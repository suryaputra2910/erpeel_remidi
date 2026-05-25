import "../globals.css";;

export const metadata = {
  title: "Personal Profile",
  description: "Website profile pribadi",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}