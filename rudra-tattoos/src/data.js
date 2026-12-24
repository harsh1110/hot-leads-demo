export const WA_NUMBER = '917990806905'
export const WA_DISPLAY = '+91 79908 06905'
export const img = (name) => `images/${name}`

export const SERVICES = [
  { id: 'custom', name: 'Custom Tattoo', icon: 'pen', image: 'custom.jpg', price: 2500, unit: 'onwards', duration: 'By design', blurb: 'A one-of-one design drawn around your idea, story and placement — never copied off a wall.' },
  { id: 'portrait', name: 'Portrait & Realism', icon: 'portrait', image: 'portrait.jpg', price: 8000, unit: 'onwards', duration: '3–6 hrs', blurb: 'Black-and-grey realism with soft shading and depth, planned from your reference photo.' },
  { id: 'geometric', name: 'Geometric & Dotwork', icon: 'geometric', image: 'geometric.jpg', price: 4000, unit: 'onwards', duration: '2–5 hrs', blurb: 'Mandalas, sacred geometry and dotwork shading built to flow with the body.' },
  { id: 'blackwork', name: 'Blackwork', icon: 'blackwork', image: 'blackwork.jpg', price: 3000, unit: 'onwards', duration: '2–4 hrs', blurb: 'Bold black ink, strong contrast and clean negative space that ages gracefully.' },
  { id: 'colour', name: 'Colour Tattoo', icon: 'colour', image: 'colour.jpg', price: 4500, unit: 'onwards', duration: '2–5 hrs', blurb: 'Vivid neo-traditional and illustrative colour, packed solid for a lasting finish.' },
  { id: 'fineline', name: 'Fine Line', icon: 'fineline', image: 'fineline.jpg', price: 1500, unit: 'onwards', duration: '45–90 mins', blurb: 'Delicate single-needle linework — minimal, elegant and precise.' },
  { id: 'coverup', name: 'Cover-Up & Rework', icon: 'layers', image: 'coverup.jpg', price: 5000, unit: 'onwards', duration: 'By design', blurb: 'Old or faded ink reimagined into a new piece. Share a clear photo for an honest assessment.' },
  { id: 'piercing', name: 'Piercing', icon: 'ring', image: 'studio.jpg', price: 800, unit: 'onwards', duration: '15–30 mins', blurb: 'Ear and nose piercing with sterile single-use needles and aftercare guidance included.' },
]

export const DESIGNS = [
  { id: 'd1', title: 'Lion & Muse', style: 'Black & Grey', image: 'portrait.jpg', placement: 'Upper arm', size: 'Large', status: 'Custom piece' },
  { id: 'd2', title: 'Mandala Shoulder', style: 'Geometric', image: 'geometric.jpg', placement: 'Shoulder', size: 'Large', status: 'Custom piece' },
  { id: 'd3', title: 'Koi & Roses', style: 'Colour', image: 'colour.jpg', placement: 'Forearm', size: 'Medium–Large', status: 'Custom piece' },
  { id: 'd4', title: 'Lion Detail', style: 'Black & Grey', image: 'blackwork.jpg', placement: 'Upper arm', size: 'Medium', status: 'Detail study' },
  { id: 'd5', title: 'Ornamental Flow', style: 'Fine Line', image: 'fineline.jpg', placement: 'Shoulder', size: 'Medium', status: 'Detail study' },
  { id: 'd6', title: 'Mandala Dotwork', style: 'Geometric', image: 'geometric-detail.jpg', placement: 'Shoulder', size: 'Medium', status: 'Detail study' },
  { id: 'd7', title: 'Koi Colour Study', style: 'Colour', image: 'colour-detail.jpg', placement: 'Forearm', size: 'Medium', status: 'Detail study' },
  { id: 'd8', title: 'In Session', style: 'Fine Line', image: 'custom.jpg', placement: 'Forearm', size: 'Medium', status: 'Studio' },
]

export const GALLERY_FILTERS = ['All', 'Black & Grey', 'Geometric', 'Colour', 'Fine Line']
export const SIZES = ['Small — under 3 inches', 'Medium — 3 to 6 inches', 'Large — over 6 inches', 'Sleeve / back piece', 'Not sure yet']
export const PLACEMENTS = ['Forearm', 'Upper arm', 'Shoulder', 'Back', 'Chest', 'Leg', 'Wrist', 'Other']
export const TIME_PREFS = ['Morning', 'Afternoon', 'Evening', 'Flexible']

const day = (offset) => {
  const d = new Date()
  d.setDate(d.getDate() + offset)
  return d.toISOString().slice(0, 10)
}

export const seedBookings = () => [
  { id: 'RT-1042', name: 'Aarav Patel', phone: '98XXXXXX21', style: 'Geometric & Dotwork', size: 'Large — over 6 inches', placement: 'Shoulder', date: day(1), time: 'Afternoon', amount: 12000, status: 'Confirmed', notes: 'Mandala extending to upper arm. Reference shared on WhatsApp.' },
  { id: 'RT-1041', name: 'Priya Shah', phone: '97XXXXXX84', style: 'Fine Line', size: 'Small — under 3 inches', placement: 'Wrist', date: day(1), time: 'Morning', amount: 2500, status: 'New enquiry', notes: 'Minimal floral sprig, wants it subtle for work.' },
  { id: 'RT-1040', name: 'Rohan Mehta', phone: '99XXXXXX07', style: 'Portrait & Realism', size: 'Large — over 6 inches', placement: 'Upper arm', date: day(2), time: 'Evening', amount: 18000, status: 'Consultation', notes: 'Lion realism. Photo reference to finalise at consult.' },
  { id: 'RT-1039', name: 'Sneha Desai', phone: '96XXXXXX53', style: 'Colour Tattoo', size: 'Medium — 3 to 6 inches', placement: 'Forearm', date: day(3), time: 'Afternoon', amount: 7500, status: 'Confirmed', notes: 'Koi and roses, colour palette approved.' },
  { id: 'RT-1038', name: 'Kunal Trivedi', phone: '95XXXXXX66', style: 'Cover-Up & Rework', size: 'Medium — 3 to 6 inches', placement: 'Forearm', date: day(4), time: 'Flexible', amount: 9000, status: 'New enquiry', notes: 'Old name tattoo to cover. Photo assessment pending.' },
  { id: 'RT-1037', name: 'Meera Joshi', phone: '98XXXXXX19', style: 'Custom Tattoo', size: 'Medium — 3 to 6 inches', placement: 'Back', date: day(-1), time: 'Evening', amount: 8500, status: 'Completed', notes: 'Ornamental back piece, session one of two done.' },
  { id: 'RT-1036', name: 'Vikram Singh', phone: '97XXXXXX42', style: 'Blackwork', size: 'Sleeve / back piece', placement: 'Upper arm', date: day(-2), time: 'Afternoon', amount: 22000, status: 'Completed', notes: 'Half sleeve blackwork, final sitting complete.' },
  { id: 'RT-1035', name: 'Ananya Iyer', phone: '99XXXXXX88', style: 'Piercing', size: 'Small — under 3 inches', placement: 'Other', date: day(2), time: 'Morning', amount: 1200, status: 'Confirmed', notes: 'Helix piercing, titanium stud preferred.' },
  { id: 'RT-1034', name: 'Devang Rana', phone: '96XXXXXX31', style: 'Geometric & Dotwork', size: 'Medium — 3 to 6 inches', placement: 'Chest', date: day(-4), time: 'Morning', amount: 6500, status: 'Completed', notes: 'Chest geometry, healed well at check-in.' },
  { id: 'RT-1033', name: 'Ishita Kapoor', phone: '95XXXXXX74', style: 'Fine Line', size: 'Small — under 3 inches', placement: 'Wrist', date: day(5), time: 'Evening', amount: 2000, status: 'Consultation', notes: 'Script lettering, font options to review.' },
]

export const CUSTOMERS = [
  { id: 'c1', name: 'Vikram Singh', phone: '97XXXXXX42', visits: 4, spent: 48500, lastStyle: 'Blackwork', note: 'Half-sleeve regular. Prefers afternoon sittings.' },
  { id: 'c2', name: 'Meera Joshi', phone: '98XXXXXX19', visits: 2, spent: 17000, lastStyle: 'Custom Tattoo', note: 'Back piece in progress, one sitting left.' },
  { id: 'c3', name: 'Aarav Patel', phone: '98XXXXXX21', visits: 2, spent: 19500, lastStyle: 'Geometric & Dotwork', note: 'Mandala series, extending down the arm.' },
  { id: 'c4', name: 'Sneha Desai', phone: '96XXXXXX53', visits: 1, spent: 7500, lastStyle: 'Colour Tattoo', note: 'First colour piece, loves neo-traditional.' },
  { id: 'c5', name: 'Devang Rana', phone: '96XXXXXX31', visits: 3, spent: 21000, lastStyle: 'Geometric & Dotwork', note: 'Geometric collector, chest and arm pieces.' },
  { id: 'c6', name: 'Priya Shah', phone: '97XXXXXX84', visits: 1, spent: 2500, lastStyle: 'Fine Line', note: 'First tattoo, prefers minimal designs.' },
]

export const REVENUE_30 = [4200, 6800, 0, 9100, 5400, 12500, 15800, 7200, 8900, 0, 10400, 6300, 14200, 16900, 8100, 9700, 5200, 11800, 0, 13400, 17600, 9200, 10800, 7400, 15200, 18900, 8600, 12100, 13800, 16400]

export const fmtINR = (n) => '₹' + Number(n || 0).toLocaleString('en-IN')
export const fmtDate = (iso) => {
  if (!iso) return '—'
  const d = new Date(iso + 'T00:00:00')
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', weekday: 'short' })
}
