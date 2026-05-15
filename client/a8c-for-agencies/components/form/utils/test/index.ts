import { extractRootDomain, isDeniedNonUniqueDomain } from '../index';

describe( 'extractRootDomain', () => {
	it( 'returns a bare domain unchanged', () => {
		expect( extractRootDomain( 'example.com' ) ).toBe( 'example.com' );
	} );

	it( 'strips https protocol', () => {
		expect( extractRootDomain( 'https://example.com' ) ).toBe( 'example.com' );
	} );

	it( 'strips http protocol', () => {
		expect( extractRootDomain( 'http://example.com' ) ).toBe( 'example.com' );
	} );

	it( 'strips www prefix', () => {
		expect( extractRootDomain( 'www.example.com' ) ).toBe( 'example.com' );
	} );

	it( 'strips protocol and www together', () => {
		expect( extractRootDomain( 'https://www.example.com' ) ).toBe( 'example.com' );
	} );

	it( 'strips trailing path', () => {
		expect( extractRootDomain( 'https://example.com/some/path' ) ).toBe( 'example.com' );
	} );

	it( 'strips query string', () => {
		expect( extractRootDomain( 'example.com?foo=bar' ) ).toBe( 'example.com' );
	} );

	it( 'strips fragment', () => {
		expect( extractRootDomain( 'example.com#section' ) ).toBe( 'example.com' );
	} );

	it( 'strips port number', () => {
		expect( extractRootDomain( 'example.com:8080' ) ).toBe( 'example.com' );
	} );

	it( 'lowercases the result', () => {
		expect( extractRootDomain( 'Example.COM' ) ).toBe( 'example.com' );
	} );

	it( 'trims whitespace', () => {
		expect( extractRootDomain( '  example.com  ' ) ).toBe( 'example.com' );
	} );

	it( 'preserves subdomains other than www', () => {
		expect( extractRootDomain( 'blog.example.com' ) ).toBe( 'blog.example.com' );
	} );
} );

describe( 'isDeniedNonUniqueDomain', () => {
	const denylist = new Set( [ 'gmail.com', 'facebook.com', 'maps.app.goo.gl' ] );

	it( 'returns false when denylist is undefined', () => {
		expect( isDeniedNonUniqueDomain( 'gmail.com' ) ).toBe( false );
	} );

	it( 'returns false when denylist is empty', () => {
		expect( isDeniedNonUniqueDomain( 'gmail.com', new Set() ) ).toBe( false );
	} );

	it( 'matches an exact denylist entry', () => {
		expect( isDeniedNonUniqueDomain( 'gmail.com', denylist ) ).toBe( true );
	} );

	it( 'matches with protocol and www', () => {
		expect( isDeniedNonUniqueDomain( 'https://www.gmail.com', denylist ) ).toBe( true );
	} );

	it( 'matches a subdomain of a denylisted domain', () => {
		expect( isDeniedNonUniqueDomain( 'mail.gmail.com', denylist ) ).toBe( true );
	} );

	it( 'returns false for a domain not in the denylist', () => {
		expect( isDeniedNonUniqueDomain( 'myagency.com', denylist ) ).toBe( false );
	} );

	it( 'handles multi-level TLD denylist entries', () => {
		expect( isDeniedNonUniqueDomain( 'maps.app.goo.gl', denylist ) ).toBe( true );
	} );
} );
