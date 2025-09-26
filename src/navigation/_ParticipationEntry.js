import React, { useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
export default function ParticipationEntry(){
  const nav = useNavigation();
  useEffect(()=>{ nav.replace('ParticipationManage'); },[nav]);
  return null;
}
