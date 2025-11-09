import React from 'react';
import Ava from '../assets/Ava.png';
export default function Testimonial() {
  return (
    <section className="max-w-6xl mx-auto px-6 mt-12 flex flex-col lg:flex-row gap-6">
      <div className="flex-1 bg-gray-800 rounded-xl p-6">
        <h1 className="text-[28px] text-gray-300">
          Hear what the community is saying
        </h1>
        <p className="mt-4 text-xs text-gray-400">
          More interesting reviews on Instagram
        </p>
        <button className="mt-6 bg-white text-emerald-600 px-4 py-2 rounded-full text-sm">
          Instagram
        </button>
      </div>

      <div className="flex-1 bg-emerald-600 rounded-xl p-6 text-gray-900 flex flex-col justify-center">
        <div className="bg-white/10 p-4 rounded-md">
          <div className="mt-3 items-center justify-between">
            <div className="items-center gap-3">
              <div className="" />

              <div className="flex">
                <img className="mr-[10px]" src={Ava} alt="" />
                <div className="flex flex-col">
                  <p className="font-semibold text-sm">Savannah Nguyen</p>
                  <p className="text-xs text-gray-800/70">Verified review</p>
                </div>
              </div>
              <p>
                Sagittis sed tortor, elementum vitae varius sodales consectetur.
                Vitae arcu ut morbi bibendum ullamcorper feugiat. Venenatis
                hendrerit cursus egestas sit ornare nunc vulputate aliquam
                sapien. Pulvinar nunc consectetur nibh consectetur mollis mauris
                est mauris amet. Sed hac vehicula id et dui morbi quam pulvinar
                condimentum. Senectus sed varius interdum nunc, arcu vulputate
                massa.
              </p>
            </div>
            <div className="text-sm">★ ★ ★ ★ ★</div>
          </div>
        </div>
      </div>
    </section>
  );
}
