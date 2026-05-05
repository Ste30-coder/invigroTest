import React from 'react';
import { B2BRegistrationHero } from '@/modules/b2b/components/registration/B2BRegistrationHero';
import { B2BRegistrationForm } from '@/modules/b2b/components/registration/B2BRegistrationForm';

export const metadata = {
  title: 'B2B Partner Registration | Invigro',
  description: 'Apply to become an Invigro wholesale partner.',
};

export default function B2BRegistrationPage() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] flex flex-col md:flex-row">
      <div className="md:w-[400px] lg:w-[480px] xl:w-[540px] shrink-0 sticky top-0 h-screen hidden md:block">
        <B2BRegistrationHero />
      </div>
      <div className="flex-1 overflow-y-auto">
        <B2BRegistrationForm />
      </div>
    </div>
  );
}
