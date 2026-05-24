export default function GymWebsite() {
  return (
    <div className="min-h-screen bg-[#f5f7fb] text-gray-800 font-sans">

      {/* HERO */}
      <section
        className="relative min-h-screen bg-cover bg-center flex items-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop')",
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-blue-300 font-semibold tracking-widest uppercase">
              Welcome To
            </p>

            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mt-4">
              The Life
              <span className="text-cyan-400"> Fitness Gym</span>
            </h1>

            <p className="mt-6 text-lg text-gray-200 max-w-xl leading-relaxed">
              Transform your body and mind with world-class equipment,
              certified trainers, and personalized fitness programs.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button className="bg-cyan-500 hover:bg-cyan-600 text-white px-8 py-4 rounded-2xl font-semibold shadow-xl transition">
                Join Today
              </button>

              <button className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-2xl font-semibold">
                View Plans
              </button>
            </div>
          </div>

          <div className="hidden md:block">
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 text-white shadow-2xl">
              <h3 className="text-3xl font-bold mb-6">
                Why Members Love Us
              </h3>

              <div className="space-y-5">
                <div>
                  <h4 className="font-bold text-cyan-300">
                    Premium Equipment
                  </h4>
                  <p className="text-gray-200 mt-1">
                    Modern gym machines and advanced workout zones.
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-cyan-300">
                    Expert Trainers
                  </h4>
                  <p className="text-gray-200 mt-1">
                    Certified coaches for weight loss and muscle gain.
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-cyan-300">
                    Flexible Timings
                  </h4>
                  <p className="text-gray-200 mt-1">
                    Morning and evening batches for all schedules.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto text-center">

          <h2 className="text-5xl font-bold">
            Why Choose Our Gym
          </h2>

          <p className="mt-5 text-gray-500 max-w-2xl mx-auto">
            Everything you need to achieve your dream physique and healthy lifestyle.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mt-16">

            <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition">
              <img
                src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=1200&auto=format&fit=crop"
                className="h-56 w-full object-cover rounded-2xl"
              />

              <h3 className="text-2xl font-bold mt-6">
                Advanced Equipment
              </h3>

              <p className="text-gray-500 mt-3">
                Modern strength and cardio machines for complete training.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition">
              <img
                src="https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1200&auto=format&fit=crop"
                className="h-56 w-full object-cover rounded-2xl"
              />

              <h3 className="text-2xl font-bold mt-6">
                Personal Training
              </h3>

              <p className="text-gray-500 mt-3">
                One-on-one expert guidance for faster transformation.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition">
              <img
                src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1200&auto=format&fit=crop"
                className="h-56 w-full object-cover rounded-2xl"
              />

              <h3 className="text-2xl font-bold mt-6">
                Transformation Programs
              </h3>

              <p className="text-gray-500 mt-3">
                Weight loss, muscle building, and fitness plans.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* PLANS */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-5xl mx-auto text-center">

          <h2 className="text-5xl font-bold">
            Membership Plans
          </h2>

          <div className="grid md:grid-cols-2 gap-10 mt-16">

            <div className="bg-[#f5f7fb] rounded-3xl p-10 shadow-lg">
              <h3 className="text-3xl font-bold">
                Basic
              </h3>

              <p className="text-6xl font-extrabold mt-6 text-cyan-600">
                ₹500
              </p>

              <p className="text-gray-500 mt-2">
                Per Month
              </p>

              <ul className="space-y-4 mt-10 text-left">
                <li>✔ Full Gym Access</li>
                <li>✔ Cardio Zone</li>
                <li>✔ Locker Facility</li>
                <li>✔ Flexible Timing</li>
              </ul>

              <button className="mt-10 bg-cyan-500 hover:bg-cyan-600 text-white w-full py-4 rounded-2xl font-semibold">
                Join Now
              </button>
            </div>

            <div className="bg-gradient-to-br from-cyan-500 to-blue-600 rounded-3xl p-10 text-white shadow-2xl">
              <h3 className="text-3xl font-bold">
                Premium
              </h3>

              <p className="text-6xl font-extrabold mt-6">
                ₹2500
              </p>

              <p className="mt-2">
                Per Month
              </p>

              <ul className="space-y-4 mt-10 text-left">
                <li>✔ Everything in Basic</li>
                <li>✔ Personal Trainer</li>
                <li>✔ Diet Guidance</li>
                <li>✔ Transformation Tracking</li>
              </ul>

              <button className="mt-10 bg-white text-cyan-700 w-full py-4 rounded-2xl font-semibold">
                Join Premium
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto text-center">

          <h2 className="text-5xl font-bold">
            Success Stories
          </h2>

          <div className="grid md:grid-cols-3 gap-8 mt-16">

            <div className="bg-white p-8 rounded-3xl shadow-lg">
              <p className="text-gray-600 leading-relaxed">
                “Amazing trainers and very supportive environment. Lost 12kg in 5 months.”
              </p>

              <h4 className="mt-6 font-bold text-cyan-600">
                Rahul Kumar
              </h4>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-lg">
              <p className="text-gray-600 leading-relaxed">
                “Best gym in the area with modern equipment and motivating coaches.”
              </p>

              <h4 className="mt-6 font-bold text-cyan-600">
                Sneha Singh
              </h4>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-lg">
              <p className="text-gray-600 leading-relaxed">
                “My body transformation journey became possible because of this gym.”
              </p>

              <h4 className="mt-6 font-bold text-cyan-600">
                Aman Verma
              </h4>
            </div>

          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="py-24 px-6 bg-gradient-to-r from-cyan-500 to-blue-600 text-white">
        <div className="max-w-5xl mx-auto text-center">

          <h2 className="text-5xl font-bold">
            Start Your Fitness Journey
          </h2>

          <p className="mt-5 text-lg text-cyan-100">
            Contact us today and become the strongest version of yourself.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mt-16 text-left">

            <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8">
              <h3 className="text-2xl font-bold">
                📍 Address
              </h3>

              <p className="mt-4 text-cyan-100">
                Churamanpur, Buxar Bihar, 802116
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8">
              <h3 className="text-2xl font-bold">
                📞 Phone
              </h3>

              <p className="mt-4 text-cyan-100">
                +91 98765 43210
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8">
              <h3 className="text-2xl font-bold">
                ✉ Email
              </h3>

              <p className="mt-4 text-cyan-100">
                manojkr@email.com
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-white py-8 text-center text-gray-500">
        © 2026 The Life Fitness Gym. All rights reserved.
      </footer>

    </div>
  );
}