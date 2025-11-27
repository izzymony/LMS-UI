'use client';
import React from 'react';
import Header from '@/app/components/Header';
import { BookOpen, Users, BarChart3, Calendar, Award, CheckCircle, ArrowRight, Star, Sparkles, TrendingUp, Zap, Shield, Clock, Globe } from 'lucide-react';

export default function Home() {
  return (
    <div className=''>
      {/* Decorative Background Elements */}
     {/*  <div className='fixed inset-0 pointer-events-none overflow-hidden'>
        <div className='absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500 rounded-full blur-[120px] opacity-[0.08] translate-x-1/2 -translate-y-1/2'></div>
        <div className='absolute bottom-0 left-0 w-[500px] h-[500px] bg-green-400 rounded-full blur-[120px] opacity-[0.08] -translate-x-1/2 translate-y-1/2'></div>
      </div> */}

      <Header />

     
    
    </div>
  );
}
