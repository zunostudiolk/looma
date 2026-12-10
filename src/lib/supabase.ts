import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {createClient, User} from '@supabase/supabase-js';

const url=process.env.EXPO_PUBLIC_SUPABASE_URL||'https://pfnpgdoqbwlggoxwdwnf.supabase.co';
const key=process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY||'';
export const isSupabaseConfigured=key.length>10;
export const supabase=isSupabaseConfigured?createClient(url,key,{auth:{storage:AsyncStorage,autoRefreshToken:true,persistSession:true,detectSessionInUrl:false}}):null;

export type GuestProfile={
 name:string; avatar:string; target:string; xp:number; gems:number;
 streak:number; completed:number[]; dailyGoal:number;
};

export async function startGuestSession(displayName:string):Promise<User>{
 if(!supabase)throw new Error('Add EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY to .env.');
 const {data,error}=await supabase.auth.getSession();
 if(error)throw error;
 let user=data.session?.user;
 if(!user){
  const result=await supabase.auth.signInAnonymously({options:{data:{display_name:displayName}}});
  if(result.error)throw result.error;
  user=result.data.user??undefined;
 }
 if(!user)throw new Error('Guest session could not be created.');
 const {error:updateError}=await supabase.auth.updateUser({data:{display_name:displayName}});
 if(updateError)throw updateError;
 return user;
}

export async function loadGuestData():Promise<Partial<GuestProfile>|null>{
 if(!supabase)return null;
 const {data:{user},error:authError}=await supabase.auth.getUser();
 if(authError||!user)return null;
 const [profile,progress]=await Promise.all([
  supabase.from('looma_profiles').select('display_name,avatar,target_language,daily_goal').eq('user_id',user.id).maybeSingle(),
  supabase.from('looma_progress').select('xp,gems,streak,completed_levels').eq('user_id',user.id).maybeSingle()
 ]);
 if(profile.error)throw profile.error;
 if(progress.error)throw progress.error;
 if(!profile.data&&!progress.data)return null;
 return {
  ...(profile.data?{name:profile.data.display_name,avatar:profile.data.avatar,target:profile.data.target_language,dailyGoal:profile.data.daily_goal}:{}),
  ...(progress.data?{xp:progress.data.xp,gems:progress.data.gems,streak:progress.data.streak,completed:Array.isArray(progress.data.completed_levels)?progress.data.completed_levels:[]}:{})
 };
}

export async function saveGuestData(p:GuestProfile):Promise<void>{
 if(!supabase)return;
 const {data:{user},error:authError}=await supabase.auth.getUser();
 if(authError)throw authError;
 if(!user)throw new Error('No active guest session.');
 const [profile,progress]=await Promise.all([
  supabase.from('looma_profiles').upsert({user_id:user.id,display_name:p.name,avatar:p.avatar,target_language:p.target,daily_goal:p.dailyGoal,updated_at:new Date().toISOString()},{onConflict:'user_id'}),
  supabase.from('looma_progress').upsert({user_id:user.id,xp:p.xp,gems:p.gems,streak:p.streak,completed_levels:p.completed,updated_at:new Date().toISOString()},{onConflict:'user_id'})
 ]);
 if(profile.error)throw profile.error;
 if(progress.error)throw progress.error;
}
