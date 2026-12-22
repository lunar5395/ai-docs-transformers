import"../chunks/DsnmJJEf.js";import{i as m,h as u,C as J,H as a,b as T,E as U,s as w}from"../chunks/C-zxg7TS.js";import{p as j,o as g,s,f,a as d,b,d as M,n as I}from"../chunks/DGxd7hEC.js";const _='{"title":"Unsloth","local":"unsloth","sections":[{"title":"Transformers integration","local":"transformers-integration","sections":[],"depth":2},{"title":"Resources","local":"resources","sections":[],"depth":2}],"depth":1}';var C=M('<meta name="hf:doc:metadata"/>'),Z=M('<p></p> <!> <!> <p><a href="https://unsloth.ai/docs" rel="nofollow">Unsloth</a> is a fine-tuning and reinforcement framework that speeds up training and reduces memory usage for large language models. It supports training in 4-bit, 8-bit, and 16-bit precision with custom RoPE and Triton kernels. Unsloth works with Llama, Mistral, Gemma, Qwen, and other model families.</p> <!> <!> <p>Unsloth wraps Transformers APIs and patches internal methods for speed.</p> <ul><li><p><code>FastLanguageModel.from_pretrained</code> loads config with <a href="/docs/transformers/v5.27.0/en/model_doc/auto#transformers.AutoConfig.from_pretrained">AutoConfig.from_pretrained()</a>. It then loads a base model with <a href="/docs/transformers/v5.27.0/en/model_doc/auto#transformers.AutoModel.from_pretrained">AutoModelForCausalLM.from_pretrained()</a>. Before loading, Unsloth patches attention, decoder layer, and rotary embedding classes inside a Transformers model.</p></li> <li><p><code>UnslothTrainer</code> extends TRL’s <a href="https://huggingface.co/docs/trl/v1.19.0/en/sft_trainer#trl.SFTTrainer" rel="nofollow">SFTTrainer</a>. Unsloth patches <a href="/docs/transformers/v5.27.0/en/main_classes/trainer#transformers.Trainer.compute_loss">compute_loss()</a> and <a href="/docs/transformers/v5.27.0/en/main_classes/trainer#transformers.Trainer.training_step">training_step()</a> to fix gradient accumulation in older Transformers versions.</p></li></ul> <!> <ul><li><a href="https://unsloth.ai/docs" rel="nofollow">Unsloth</a> docs</li> <li><a href="https://huggingface.co/blog/unsloth-trl" rel="nofollow">Make LLM Fine-tuning 2x faster with Unsloth and TRL</a> blog post</li></ul> <!> <p></p>',1);function Q(c,h){j(h,!1),g(()=>{new URLSearchParams(window.location.search).get("fw")}),m();var n=Z();u("1vic204",i=>{var p=C();w(p,"content",_),d(i,p)});var l=s(f(n),2);J(l,{containerStyle:"float: inline-end; margin-inline-start: 10px; display: inline-flex; position: relative; z-index: 10;"});var t=s(l,2);a(t,{title:"Unsloth",local:"unsloth",headingTag:"h1"});var o=s(t,4);T(o,{code:"ZnJvbSUyMGRhdGFzZXRzJTIwaW1wb3J0JTIwbG9hZF9kYXRhc2V0JTBBZnJvbSUyMHRyYW5zZm9ybWVycyUyMGltcG9ydCUyMFRyYWluaW5nQXJndW1lbnRzJTBBZnJvbSUyMHVuc2xvdGglMjBpbXBvcnQlMjBGYXN0TGFuZ3VhZ2VNb2RlbCUwQWZyb20lMjB1bnNsb3RoLnRyYWluZXIlMjBpbXBvcnQlMjBVbnNsb3RoVHJhaW5lciUwQSUwQW1vZGVsJTJDJTIwdG9rZW5pemVyJTIwJTNEJTIwRmFzdExhbmd1YWdlTW9kZWwuZnJvbV9wcmV0cmFpbmVkKCUwQSUyMCUyMCUyMCUyMG1vZGVsX25hbWUlM0QlMjJ1bnNsb3RoJTJGTGxhbWEtMy4yLTFCLUluc3RydWN0JTIyJTJDJTBBJTIwJTIwJTIwJTIwbWF4X3NlcV9sZW5ndGglM0QyMDQ4JTJDJTBBJTIwJTIwJTIwJTIwbG9hZF9pbl80Yml0JTNEVHJ1ZSUyQyUwQSklMEElMEFtb2RlbCUyMCUzRCUyMEZhc3RMYW5ndWFnZU1vZGVsLmdldF9wZWZ0X21vZGVsKCUwQSUyMCUyMCUyMCUyMG1vZGVsJTJDJTBBJTIwJTIwJTIwJTIwciUzRDE2JTJDJTBBJTIwJTIwJTIwJTIwbG9yYV9hbHBoYSUzRDE2JTJDJTBBJTIwJTIwJTIwJTIwdGFyZ2V0X21vZHVsZXMlM0QlNUIlMjJxX3Byb2olMjIlMkMlMjAlMjJrX3Byb2olMjIlMkMlMjAlMjJ2X3Byb2olMjIlMkMlMjAlMjJvX3Byb2olMjIlMkMlMjAlMjJnYXRlX3Byb2olMjIlMkMlMjAlMjJ1cF9wcm9qJTIyJTJDJTIwJTIyZG93bl9wcm9qJTIyJTVEJTJDJTBBKSUwQSUwQWRhdGFzZXQlMjAlM0QlMjBsb2FkX2RhdGFzZXQoJTIydHJsLWxpYiUyRkNhcHliYXJhJTIyJTJDJTIwc3BsaXQlM0QlMjJ0cmFpbiU1QiUzQTUwMCU1RCUyMiklMEFkYXRhc2V0JTIwJTNEJTIwZGF0YXNldC5tYXAobGFtYmRhJTIweCUzQSUyMCU3QiUyMnRleHQlMjIlM0ElMjB4JTVCJTIyY29udmVyc2F0aW9ucyUyMiU1RCU1QjAlNUQlNUIlMjJ2YWx1ZSUyMiU1RCU3RCklMEElMEF0cmFpbmVyJTIwJTNEJTIwVW5zbG90aFRyYWluZXIoJTBBJTIwJTIwJTIwJTIwbW9kZWwlM0Rtb2RlbCUyQyUwQSUyMCUyMCUyMCUyMHRva2VuaXplciUzRHRva2VuaXplciUyQyUwQSUyMCUyMCUyMCUyMHRyYWluX2RhdGFzZXQlM0RkYXRhc2V0JTJDJTBBJTIwJTIwJTIwJTIwZGF0YXNldF90ZXh0X2ZpZWxkJTNEJTIydGV4dCUyMiUyQyUwQSUyMCUyMCUyMCUyMG1heF9zZXFfbGVuZ3RoJTNEMjA0OCUyQyUwQSUyMCUyMCUyMCUyMGFyZ3MlM0RUcmFpbmluZ0FyZ3VtZW50cyglMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjBvdXRwdXRfZGlyJTNEJTIyb3V0cHV0cyUyMiUyQyUwQSUyMCUyMCUyMCUyMCUyMCUyMCUyMCUyMHBlcl9kZXZpY2VfdHJhaW5fYmF0Y2hfc2l6ZSUzRDIlMkMlMEElMjAlMjAlMjAlMjAlMjAlMjAlMjAlMjBudW1fdHJhaW5fZXBvY2hzJTNEMSUyQyUwQSUyMCUyMCUyMCUyMCklMkMlMEEpJTBBJTBBdHJhaW5lci50cmFpbigp",highlighted:`<span class="hljs-keyword">from</span> datasets <span class="hljs-keyword">import</span> load_dataset
<span class="hljs-keyword">from</span> transformers <span class="hljs-keyword">import</span> TrainingArguments
<span class="hljs-keyword">from</span> unsloth <span class="hljs-keyword">import</span> FastLanguageModel
<span class="hljs-keyword">from</span> unsloth.trainer <span class="hljs-keyword">import</span> UnslothTrainer

model, tokenizer = FastLanguageModel.from_pretrained(
    model_name=<span class="hljs-string">&quot;unsloth/Llama-3.2-1B-Instruct&quot;</span>,
    max_seq_length=<span class="hljs-number">2048</span>,
    load_in_4bit=<span class="hljs-literal">True</span>,
)

model = FastLanguageModel.get_peft_model(
    model,
    r=<span class="hljs-number">16</span>,
    lora_alpha=<span class="hljs-number">16</span>,
    target_modules=[<span class="hljs-string">&quot;q_proj&quot;</span>, <span class="hljs-string">&quot;k_proj&quot;</span>, <span class="hljs-string">&quot;v_proj&quot;</span>, <span class="hljs-string">&quot;o_proj&quot;</span>, <span class="hljs-string">&quot;gate_proj&quot;</span>, <span class="hljs-string">&quot;up_proj&quot;</span>, <span class="hljs-string">&quot;down_proj&quot;</span>],
)

dataset = load_dataset(<span class="hljs-string">&quot;trl-lib/Capybara&quot;</span>, split=<span class="hljs-string">&quot;train[:500]&quot;</span>)
dataset = dataset.<span class="hljs-built_in">map</span>(<span class="hljs-keyword">lambda</span> x: {<span class="hljs-string">&quot;text&quot;</span>: x[<span class="hljs-string">&quot;conversations&quot;</span>][<span class="hljs-number">0</span>][<span class="hljs-string">&quot;value&quot;</span>]})

trainer = UnslothTrainer(
    model=model,
    tokenizer=tokenizer,
    train_dataset=dataset,
    dataset_text_field=<span class="hljs-string">&quot;text&quot;</span>,
    max_seq_length=<span class="hljs-number">2048</span>,
    args=TrainingArguments(
        output_dir=<span class="hljs-string">&quot;outputs&quot;</span>,
        per_device_train_batch_size=<span class="hljs-number">2</span>,
        num_train_epochs=<span class="hljs-number">1</span>,
    ),
)

trainer.train()`,lang:"py",wrap:!1});var e=s(o,2);a(e,{title:"Transformers integration",local:"transformers-integration",headingTag:"h2"});var r=s(e,6);a(r,{title:"Resources",local:"resources",headingTag:"h2"});var y=s(r,4);U(y,{source:"https://github.com/huggingface/transformers/blob/main/docs/source/en/community_integrations/unsloth.md"}),I(2),d(c,n),b()}export{Q as component};
