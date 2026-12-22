import"../chunks/DsnmJJEf.js";import{i as M,h as K,H as l,D as r,E as R,s as C}from"../chunks/C-zxg7TS.js";import{p as L,o as x,s as e,f as w,a as _,b as z,c as a,d as v,n as o,r as n}from"../chunks/DGxd7hEC.js";const S='{"title":"Kernels","local":"kernels","sections":[{"title":"kernelize","local":"transformers.kernelize","sections":[],"depth":3},{"title":"KernelConfig","local":"transformers.KernelConfig","sections":[],"depth":3}],"depth":2}';var P=v('<meta name="hf:doc:metadata"/>'),D=v(`<p></p> <!> <p>This page documents the kernels configuration utilities.</p> <!> <div class="docstring border-l-2 border-t-2 pl-4 pt-3.5 border-gray-100 rounded-tl-xl mb-6 mt-8"><!> <p>Temporarily register hidden kernel wrappers so <code>kernelize</code> can discover and replace them.</p></div> <!> <div class="docstring border-l-2 border-t-2 pl-4 pt-3.5 border-gray-100 rounded-tl-xl mb-6 mt-8"><!> <p>Kernel configuration class. This class is used to configure the kernel mapping for a model.</p> <div class="docstring border-l-2 border-t-2 pl-4 pt-3.5 border-gray-100 rounded-tl-xl mb-6 mt-8"><!> <p>Transforms a simple kernel_mapping of the form:
&#123;
“RMSNorm”:
(“kernels-community/layer_norm:LlamaRMSNorm”, &#123;“version”: 1, “trust_remote_code”: True}),
…
},</p> <p>or for local path:</p> <p>&#123;
“RMSNorm”:
“/home/user/liger_kernels:LigerRMSNorm”,
…
},</p> <p>into a nested mapping:</p> <p>&#123;
“RMSNorm”: &#123;
“cuda”: &#123;
Mode.INFERENCE: LayerRepository(
repo_id=“kernels-community/layer_norm”,
layer_name=“LlamaRMSNorm”,
version=1,
trust_remote_code=True,
)
}
}
}</p> <p>or for local path:</p> <p>&#123;
“RMSNorm”: &#123;
“cuda”: &#123;
Mode.INFERENCE: LocalLayerRepository(
repo_path=Path(“/home/user/liger_kernels”),
layer_name=“LigerRMSNorm”,
)
}
}
}</p> <p>that’s compatible with the kernels library.</p> <p>The device is inferred from the model’s parameters if not provided.
The Mode is inferred from the model’s training state.</p></div> <div class="docstring border-l-2 border-t-2 pl-4 pt-3.5 border-gray-100 rounded-tl-xl mb-6 mt-8"><!> <p>Validates the kernel_mapping to ensure that:</p> <ol><li>Each layer_name in the mapping is registered in the model (i.e., the model contains a module with a matching kernel_layer_name).</li> <li>Each kernel value is <ul><li>either a string of the form ‘org/repo:layer_name’ or a tuple with the same as string and a dict of &#123;“revision”/“version/trust_remote_code”: …},</li> <li>or a dict mapping supported device types to such values as above.</li></ul></li> <li>Each device key in a dict is one of “cuda”, “rocm”, “xpu”, “npu”, “neuron”, “tpu”, or “mps”.</li> <li>Each trust remote code key must be a bool.</li> <li>Each revision or version key must exist mutually exclusive if it has been passed explicitly.</li> <li>Each repo_name is a valid repository and layer name in the format ‘org/repo:layer_name’ (i.e., a string containing both a slash and a colon).</li> <li>If a local path is detected, it should be in the format ‘/abs/path:layer_name’, where the absolute path points to the kernel repository, like “/home/user/layer_norm”.</li></ol></div></div> <!> <p></p>`,1);function H(b,k){L(k,!1),x(()=>{new URLSearchParams(window.location.search).get("fw")}),M();var m=D();K("meue48",u=>{var f=P();C(f,"content",S),_(u,f)});var p=e(w(m),2);l(p,{title:"Kernels",local:"kernels",headingTag:"h2"});var d=e(p,4);l(d,{title:"kernelize",local:"transformers.kernelize",headingTag:"h3"});var t=e(d,2),y=a(t);r(y,{name:"transformers.kernelize",anchor:"transformers.kernelize",source:"https://github.com/huggingface/transformers/blob/v5.27.0/src/transformers/integrations/hub_kernels.py#L509",parameters:[{name:"model",val:": PreTrainedModel"},{name:"mode",val:": Mode | None = None"},{name:"kernel_config",val:": KernelConfig | None = None"},{name:"device_map",val:": dict | None = None"}]}),o(2),n(t);var c=e(t,2);l(c,{title:"KernelConfig",local:"transformers.KernelConfig",headingTag:"h3"});var i=e(c,2),h=a(i);r(h,{name:"class transformers.KernelConfig",anchor:"transformers.KernelConfig",source:"https://github.com/huggingface/transformers/blob/v5.27.0/src/transformers/utils/kernel_config.py#L92",parameters:[{name:"kernel_mapping",val:" = None"},{name:"use_local_kernel",val:" = False"},{name:"inherit_mapping",val:" = True"}]});var s=e(h,4),N=a(s);r(N,{name:"create_compatible_mapping",anchor:"transformers.KernelConfig.create_compatible_mapping",source:"https://github.com/huggingface/transformers/blob/v5.27.0/src/transformers/utils/kernel_config.py#L250",parameters:[{name:"model",val:""},{name:"compile",val:" = False"}]}),o(18),n(s);var g=e(s,2),E=a(g);r(E,{name:"sanitize_kernel_mapping",anchor:"transformers.KernelConfig.sanitize_kernel_mapping",source:"https://github.com/huggingface/transformers/blob/v5.27.0/src/transformers/utils/kernel_config.py#L131",parameters:[{name:"model",val:""}],parametersDescription:[{anchor:"transformers.KernelConfig.sanitize_kernel_mapping.model",description:"<strong>model</strong> &#x2014; The model instance whose modules are checked for registered kernel_layer_name attributes.",name:"model"}],raiseDescription:`
<ul>
<li><code>ValueError</code> — If a layer_name is not registered in the model, if a device is not supported,
or if a repo_name is not a valid ‘org/repo:layer_name’ string.</li>
</ul>
`,raiseType:`
<p><code>ValueError</code></p>
`}),o(4),n(g),n(i);var T=e(i,2);R(T,{source:"https://github.com/huggingface/transformers/blob/main/docs/source/en/main_classes/kernels.md"}),o(2),_(b,m),z()}export{H as component};
