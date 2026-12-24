import torch,time,json,os,soundfile as sf,gc
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(4); torch.manual_seed(7)
S=json.load(open("scripts.json"))
RT="Écoute bien, parce que celle-là, personne ne te l'a jamais racontée. Tu marches dessus tous les jours, et tu ne le sais même pas. Sérieusement, regarde ça !"
if not os.path.exists("ref.wav"):
    m=Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",device_map="cpu",dtype=torch.bfloat16)
    w,sr=m.generate_voice_design(text=RT,language="French",instruct="Voix d'homme français d'une trentaine d'années, accent parisien neutre, chaleureuse et complice, un peu malicieuse, débit rapide et rythmé, énergique, comme un ami qui raconte une anecdote incroyable. Prise de son proche, sans écho.")
    sf.write("ref.wav",w[0],sr); print("ref",len(w[0])/sr,flush=True); del m; gc.collect()
m=Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-Base",device_map="cpu",dtype=torch.bfloat16)
p=m.create_voice_clone_prompt(ref_audio="ref.wav",ref_text=RT)
for k,t in S.items():
    if os.path.exists(k+".wav"): continue
    t0=time.time(); w,sr=m.generate_voice_clone(text=t,language="French",voice_clone_prompt=p)
    sf.write(k+".wav",w[0],sr); print(k,round(len(w[0])/sr,1),round(time.time()-t0),flush=True)
