/**
 * The Personal Brand Playbook's cover on a tablet, drawn in markup so the
 * course name on it stays current (the old photo, playbook-preview.jpg, still
 * reads "LinkedIn Unlocked"). Layout follows the approved page copy.
 */
export default function PlaybookCover({ className = '' }) {
  return (
    <div
      role="img"
      aria-label="Your Personal Brand Playbook, from The Professional Visibility and Growth Course, by Dr. Nkem Ezeamama, MD"
      className={`mx-auto w-full max-w-[360px] rotate-[-4deg] rounded-[26px] bg-[#11100e] p-3.5 shadow-[0_28px_60px_rgb(0_0_0/0.4)] ${className}`}
    >
      <div className="relative aspect-[332/452] overflow-hidden rounded-[14px] bg-white">
        <span className="absolute -right-[90px] -top-[120px] h-[250px] w-[330px] rounded-full bg-forest" />
        <span className="absolute -right-20 top-[70px] size-[130px] rounded-full bg-gold" />
        <span className="absolute -bottom-[110px] -right-[90px] size-[230px] rounded-full bg-forest" />
        <div className="absolute inset-0 flex flex-col px-[26px] pb-6 pt-[150px] text-left">
          <p className="max-w-[240px] text-[23px] font-bold leading-[1.12] text-forest">
            THE PROFESSIONAL VISIBILITY AND GROWTH COURSE
          </p>
          <p className="mt-3 text-[12px] font-bold text-gold-text">YOUR PERSONAL BRAND PLAYBOOK</p>
          <p className="mt-1.5 max-w-[210px] text-[12px] leading-[1.45] text-ink/85">
            You don’t need to become an influencer. You need to become findable.
          </p>
          <p className="mt-auto max-w-[160px] text-[12px] leading-[1.45] text-ink/85">
            <strong>Dr. Nkem Ezeamama, MD</strong>
            <br />
            Founder, Pheenyx Capital · My Expansive Life
          </p>
        </div>
      </div>
    </div>
  )
}
