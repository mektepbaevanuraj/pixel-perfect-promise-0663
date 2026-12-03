import { Save } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { useEcosyr } from '@/lib/ecosyr/context';
import { supabase } from '@/integrations/supabase/client';
import type { Json } from '@/integrations/supabase/types';
export function SaveResult({module,title,content}:{module:string;title:string;content:NonNullable<Json>}){const {user,tr}=useEcosyr();const [saving,setSaving]=useState(false);return <Button variant="outline" disabled={saving} onClick={async()=>{if(!user){toast.info(tr('Сақтау үшін кіріңіз.','Войдите, чтобы сохранить.','Sign in to save your result.'));return;}setSaving(true);const {error}=await supabase.from('workspace_records').insert({user_id:user.id,module,title,content});setSaving(false);if(error)toast.error(tr('Сақтау мүмкін болмады.','Не удалось сохранить.','Could not save your result.'));else toast.success(tr('Кабинетке сақталды.','Сохранено в кабинет.','Saved to your dashboard.'));}}><Save/>{tr('Нәтижені сақтау','Сохранить результат','Save result')}</Button>;}
