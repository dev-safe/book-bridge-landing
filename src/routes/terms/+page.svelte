<script>
	import { SITE_URL } from '$lib/catalog.js';

	const LAST_UPDATED = '22 December 2026';
	const CONTACT_EMAIL = 'contact@devsafe.cm';
</script>

<svelte:head>
	<title>Terms of Service — BookBridge</title>
	<meta
		name="description"
		content="Terms of Service for BookBridge, a peer-to-peer used textbook marketplace for students in Cameroon operated by DevSafe."
	/>
	<link rel="canonical" href={`${SITE_URL}/terms`} />
	<meta property="og:title" content="Terms of Service — BookBridge" />
	<meta
		property="og:description"
		content="Rules, payments, escrow, disputes, age verification, and safety guidelines for using BookBridge in Cameroon."
	/>
	<meta property="og:url" content={`${SITE_URL}/terms`} />
</svelte:head>

<section class="policy">
	<article class="card">
		<h1>Terms of Service</h1>
		<p class="meta">Last updated: {LAST_UPDATED}</p>

		<p>
			Welcome to BookBridge, a peer-to-peer textbook marketplace for students in Cameroon operated by
			DevSafe. By creating an account or using the app or website you agree to these terms. Please
			read them carefully.
		</p>

		<div class="notice">
			<strong>Interim terms.</strong> This version describes how BookBridge works today. It is under
			legal review and will be updated; we will notify you in the app before any material change
			takes effect.
		</div>

		<h2>1. Who These Terms Cover</h2>
		<p>
			BookBridge is built for students in Cameroon aged 10 to 22, and for parents or guardians who
			buy books on behalf of a student. These terms apply to everyone who creates an account, lists a
			book, buys a book, or otherwise uses the app or website. If you use BookBridge on behalf of a
			minor, you accept these terms for both yourself and that minor.
		</p>

		<h2>2. How the Marketplace Works</h2>
		<p>
			Listings are posted by individual users. BookBridge is not the seller of any book; we provide
			the platform and process payments between buyer and seller.
		</p>
		<ul>
			<li>
				<strong>Fees:</strong> the buyer pays the listed price plus a 6% service fee. The seller
				receives 100% of the listed price.
			</li>
			<li>Free sellers may have up to 3 active listings at a time.</li>
			<li>
				A listing stays up for 60 days. We remind you a week before it expires; renew it to keep it
				listed, or it is hidden from buyers until you renew it.
			</li>
			<li>
				Sellers must describe each book honestly (title, edition, condition) and must only list
				books they own and can hand over.
			</li>
		</ul>

		<h2>3. Payments &amp; Escrow</h2>
		<p>
			Payments are made with MTN Mobile Money or Orange Money through our payment partner, Fapshi.
			When a buyer pays, the money is held in escrow; it is not sent to the seller straight away.
		</p>
		<ul>
			<li>
				<strong>Buyer confirms receipt:</strong> the seller is paid to their registered Mobile Money
				number.
			</li>
			<li>
				<strong>Buyer opens a dispute:</strong> the money stays held until BookBridge resolves the
				dispute.
			</li>
			<li>
				<strong>No response:</strong> if the buyer neither confirms nor disputes within 5 days of
				payment, the money is released to the seller automatically.
			</li>
		</ul>
		<p>Sellers must keep a valid Mobile Money number in their profile to receive payouts.</p>

		<h2>4. Disputes</h2>
		<p>
			If a book is not handed over, or is materially different from its listing, the buyer can open a
			dispute from their transaction history before the 5-day window ends, giving a short reason. A
			BookBridge administrator reviews the case and decides either to release the payment to the
			seller or to refund the buyer. BookBridge's decision is final for that transaction. Opening
			false disputes is a breach of these terms.
		</p>

		<h2>5. Age &amp; Guardians</h2>
		<p>
			New accounts are open to users aged 10 to 22. Anyone can browse and list books, but you must
			verify your identity before you can buy a book or receive a payout, and buyers cannot pay for
			books listed by unverified sellers.
		</p>
		<ul>
			<li><strong>18 and over:</strong> your National Identity Card (CNI).</li>
			<li>
				<strong>15 to 17:</strong> your school ID. Once verified, you may pay and receive payouts
				yourself.
			</li>
			<li>
				<strong>10 to 14:</strong> your school ID plus your parent's or guardian's CNI and their
				Mobile Money number. All payments and payouts for the account use that number, and the
				parent or guardian is responsible for them.
			</li>
		</ul>
		<p>
			A BookBridge administrator reviews each submission and may reject it if the documents are
			unclear or do not match. Parents and guardians remain responsible for supervising a minor's use
			of the app.
		</p>

		<h2>6. Data &amp; Privacy</h2>
		<p>
			We collect the information needed to run the marketplace: your name, email, profile details,
			school, class and locality, your listings and messages, your age declaration, your Mobile Money
			payout number, and the days you use the app. We use it to operate accounts, process payments
			and payouts, prevent fraud, resolve disputes, and count active users.
		</p>
		<p>
			For identity verification we also collect your date of birth, photos of your ID documents and,
			for users aged 10 to 14, a parent's or guardian's Mobile Money number. ID photos are stored
			privately, seen only by BookBridge administrators, and deleted once the review is complete; we
			keep only the result, the type of ID and your date of birth.
		</p>
		<p>
			Your contact details are shared only with the other party in a transaction. We never sell your
			data. We process personal data, including that of minors, in line with Cameroon's laws on
			personal data protection (Law No. 2024/017). See our <a href="/privacy">Privacy Policy</a> for
			full details and <a href="/delete-account">Delete your account</a> to remove your data.
		</p>

		<h2>7. Safety &amp; Meetups</h2>
		<p>
			Handovers are arranged directly between buyer and seller. Suggested meetup points are
			suggestions only, not guarantees of safety. Meet in daylight in busy public places, bring a
			friend or tell an adult where you are going, inspect the book before confirming receipt, and
			never pay outside the app. BookBridge is not responsible for what happens during in-person
			meetings between users.
		</p>

		<h2>8. Prohibited Conduct</h2>
		<ul>
			<li>Fraud, scams, or fake or misleading listings.</li>
			<li>Selling the same book to more than one buyer.</li>
			<li>Moving a deal off the app to avoid fees or escrow.</li>
			<li>Counterfeit, photocopied, stolen, or non-educational items.</li>
			<li>Harassment, threats, or abuse of other users.</li>
			<li>Impersonating another person or giving false age, identity, or payment details.</li>
		</ul>

		<h2>9. Account Suspension &amp; Reporting</h2>
		<p>
			We may suspend or close accounts that break these terms or the law, and may hold related
			payments while we investigate. To report a user, listing, or problem, use Contact Us in the
			app or email <a href="mailto:{CONTACT_EMAIL}">{CONTACT_EMAIL}</a>. If you believe your account
			was suspended in error, contact us within 30 days and we will review the decision.
		</p>
		<p>
			BookBridge provides the platform "as is". To the extent permitted by law, we are not liable for
			losses arising from dealings between users outside our payment and escrow process.
		</p>

		<h2>10. Changes &amp; Contact</h2>
		<p>
			We may update these terms as the service grows. The date at the top of this page shows the
			latest version, and we will tell you in the app before any material change takes effect.
			Continuing to use BookBridge after a change means you accept the updated terms. These terms are
			governed by the laws of the Republic of Cameroon.
		</p>
		<p>
			Questions? Reach us through Contact Us in the app or email
			<a href="mailto:{CONTACT_EMAIL}">{CONTACT_EMAIL}</a>.
		</p>

		<p class="powered">
			Powered by
			<a href="https://www.devsafe.cm" target="_blank" rel="noopener noreferrer">DevSafe</a>
		</p>
	</article>
</section>

<style>
	.policy {
		max-width: 760px;
		margin: 0 auto;
		padding: 7rem 1.25rem 3rem;
	}

	.card {
		background: var(--bg-card);
		border: 1px solid var(--border-color);
		border-radius: 1rem;
		box-shadow: var(--shadow-md);
		padding: 2rem 1.5rem;
		color: var(--text-secondary);
		line-height: 1.65;
	}

	h1 {
		margin: 0 0 0.25rem;
		font-size: 1.75rem;
		font-family: var(--font-header);
		color: var(--text-primary);
	}

	h2 {
		margin: 2rem 0 0.5rem;
		font-size: 1.15rem;
		font-family: var(--font-header);
		color: var(--text-primary);
	}

	.meta {
		margin: 0 0 1.5rem;
		color: var(--text-muted);
		font-size: 0.9rem;
	}

	.notice {
		margin: 1.25rem 0 1.5rem;
		padding: 1rem 1.1rem;
		border-radius: 0.75rem;
		border: 1px solid rgba(217, 119, 6, 0.35);
		background: rgba(251, 191, 36, 0.12);
		color: var(--text-primary);
		font-size: 0.92rem;
	}

	ul {
		padding-left: 1.25rem;
	}

	li {
		margin-bottom: 0.4rem;
	}

	strong {
		color: var(--text-primary);
	}

	a {
		color: var(--scholar-blue);
	}

	.powered {
		margin-top: 2.5rem;
		text-align: center;
		color: var(--text-muted);
		font-size: 0.9rem;
	}
</style>
