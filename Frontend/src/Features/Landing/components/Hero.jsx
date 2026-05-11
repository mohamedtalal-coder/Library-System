import React from 'react';
import Button from '../../../Common/Components/Buttons/Button';
import { useNavigate } from 'react-router-dom';

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="mx-auto px-6 md:px-12 py-20 md:py-32 flex flex-col md:flex-row items-center gap-12">
      {/* Content Column */}
      <div className="flex-1 space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-badge-container text-on-badge-container rounded-full">
          <span className="material-symbols-outlined text-[16px]">auto_stories</span>
          <span className="font-label-caps text-label-caps uppercase tracking-wider">Academic Portal</span>
        </div>
        
        <h1 className="font-h1 text-[48px] md:text-[64px] text-on-surface leading-[1.1] tracking-tight">
          Quiet productivity for <br/>
          <span className="text-primary">every reader.</span>
        </h1>
        
        <p className="text-body-lg font-body-lg text-secondary max-w-lg leading-relaxed">
          A streamlined digital companion for your physical library. Browse the catalog, 
          track your borrows, and stay organized without the clutter.
        </p>

        <div className="flex flex-wrap gap-4 pt-4">
          <Button variant='primary' size='md' onClick={() => navigate('/library')}>
            Enter Library
          </Button>
          <Button variant='ghost' size='md' onClick={() => {
            document.getElementById('features-section')?.scrollIntoView({ behavior: 'smooth' });
          }}>
            Learn More
          </Button>
        </div>
      </div>

      {/* Visual Column */}
      <div className="flex-1 relative">
        <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-[0_12px_30px_rgba(74,144,226,0.08)] bg-white p-4">
          <img 
            className="w-full h-full object-cover rounded-2xl" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDbah3tGNpePqSDi91PiWCbqyjBsFmwG0BCozrcIsLS9ChL88upHSZwZ6KT3mxxJ9zTuCRgDB4DmKY87rnnxnv-SxaiEfjza3RmkapKYtuBV65NqMD51pA1WVrwqj_RjCqPpaRZeamZyU5ckx-fUZjTYZWDubGrId9-uktxLvd2rWRar9TQ_kKWLn9bHz6qJojOkh8G136S_BBpp5AvtS3il1OeZJWWZrcl3S7lX_xK0A8Wqm7bIA2fLCSPE5d9xg3HXiAwhv6PO9E" 
            alt="Library Interior" 
          />
        </div>

        {/* Floating Stats Card */}
        <div className="absolute -bottom-6 -left-6 bg-white py-6 px-4 rounded-2xl shadow-xl border border-slate-50 max-w-[200px]">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center text-primary bg-badge-container">
              <span className="material-symbols-outlined">verified</span>
            </div>
            <div className="text-body-sm font-bold text-on-surface">Available Now</div>
          </div>
          <div className="text-[24px] font-h2 text-primary font-bold">4,200+</div>
          <div className="text-body-sm text-secondary">Physical Volumes</div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
