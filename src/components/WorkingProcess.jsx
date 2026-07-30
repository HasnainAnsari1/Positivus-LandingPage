import React, { useState } from 'react';
import WorkingProcessCard from './ui/WorkingProcessCard';
import { workingProccess } from '../data';
import SectionHeading from './ui/SectionHeading';

const WorkingProcess = () => {

   const [openId, setOpenId] = useState('01');
   const handleToggle = (id) => {
    setOpenId(openId === id ? null : id);
  };
  return (
    <section className="mx-auto container px-6">
      <div className="heading mb-10">
        <SectionHeading
          text="Step-by-Step Guide to Achieving Your Business Goals Step-by-Step Guide to Achieving Your Business Goals"
          heading="Our Working Process"
        />
      </div>

      <div>
        {workingProccess.map((proccess) => {
          return (
            <WorkingProcessCard
              text={proccess.text}
              title={proccess.title}
              id={proccess.id}
              isOpen={openId === proccess.id}
              onToggle={() => handleToggle(proccess.id)}
            />
          );
        })}
      </div>
    </section>
  );
};

export default WorkingProcess;
