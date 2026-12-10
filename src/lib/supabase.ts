import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {createClient} from '@supabase/supabase-js';
const url=process.env.EXPO_PUBLIC_SUPABASE_URL||'https://pfnpgdoqbwlggoxwdwnf.supabase.co';
const key=process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY||'';
export const isSupabaseConfigured=key.length>10;
export const supabase=isSupabaseConfigured?createClient(url,key,{auth:{storage:AsyncStorage,autoRefreshToken:true,persistSession:true,detectSessionInUrl:false}}):null;
export async function startGuestSession(displayName:string){
 if(!supabase)throw new Error('Add the Supabase publishable key to .env.');
 const {data,error}=await supabase.auth.getSession();if(error)throw error;
 let user=data.session?.user;
 if(!user){const result=await supabase.auth.signInAnonymously({options:{data:{display_name:displayName}}});if(result.error)throw result.error;user=result.data.user??undefined;}
 if(user){const {error:updateError}=await supabase.auth.updateUser({data:{display_name:displayName}});if(updateError)throw updateError;}
 return user;
}