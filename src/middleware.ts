import { NextRequest, NextResponse } from 'next/server'

export const config = {
//   matcher: ['/', '/index'],
    matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}

export function middleware(req: NextRequest) {
  if (process.env.DISABLE_BASIC_AUTH === 'true') {
    return NextResponse.next()
  }

  const basicAuth = req.headers.get('authorization')
  // console.log('Middleware running for:', req.nextUrl.pathname)

  if (basicAuth) {
    const authValue = basicAuth.split(' ')[1]
    const [user, pwd] = decodeBase64(authValue).split(':')

    const envUser = process.env.BASIC_AUTH_USER || 'admin'
    const envPwd = process.env.BASIC_AUTH_PASSWORD || 'password'
    console.log(`Basic Auth [input]: ${user}/${pwd} [env]: ${envUser}/${envPwd}`)
    if (user === envUser && pwd === envPwd) {
      return NextResponse.next()
    }
  }

  // return NextResponse.rewrite(url)
  return NextResponse.json({ message: 'Authentication required' }, { status: 401, headers: { 'WWW-Authenticate': 'Basic realm="Secure Area"' } })
}

function decodeBase64(base64: string): string {
  if (typeof atob === 'function') {
    return atob(base64);
  }
  // Node.js/Edge RuntimeでBufferが利用可能な場合のフォールバック
  return Buffer.from(base64, 'base64').toString('utf8');
}