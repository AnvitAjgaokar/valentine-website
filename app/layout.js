export const metadata = {
  title: 'Will You Be My Valentine Chotu? 💕',
  description: 'A special Valentine\'s Day proposal',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=5, user-scalable=yes',
  themeColor: '#ff69b4',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Be My Valentine',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
      </head>
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  )
}
