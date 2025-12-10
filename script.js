/* ==========================================================================
   CONFIGURAÇÕES GERAIS E DADOS ESTÁTICOS
   ========================================================================== */
const CONSTANTS = {
    // Logo completa da Benali (igual ao código original)
    LOGO_BASE64: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAR0AAABUCAYAAAC/SuNrAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAABNCSURBVHhe7V0tcOW2Fi4sLCwsLCx8rJ1p0ldYuCBXXriwsHBZ4MKFhQt33tqZwMDAwsLCwMDAvvn0c6N7rJ+jY9nWTfTNfDO7ubYk20efj46O5K++WhE/Dp+/+XkYf7oYxt8vh/H9pZo+XqrpzueFuvkTv10MX/7Asf8dbr+j5XR0dHREAdHQIgNRGaZ/JbxQ41+X6ub6cph+oOV3dHR0aI8GnsqFmv6mArKYanyAh9Q9oI6Ojq9+HO6+Nl7N+DATi9pU49Olmj5A4Gg7Ojo69sHPw/QrDZnkSMtg43KY3l6o6Z+ZOKxNNT0iBgTBo22qCXhWOg61Mn8ZvvyGWJZjH1J2rAm8tKkNchgbaUAHZn00Q1pGFj8O07c65hIobEtawVutg1oBmNW7FfVQVcfFxvdoC21fR4cE5mU6t7ccYza4uuigk+/i3cSoxid4CrSdNbC36FDq+66mD7E3TkcHB2clOujcOq4SKIRFE5Nx4zpMnX94/v/SmND4nrZ3KVoTnSP1fby57rGtDgnORnRMns385CTV9Hihpk+Xw/iGG3+xQamPEhFCXdx6OGhWdBzNPVpteNnxMnEWogPRoCelaOI94xtaTikuhv/950JNn2n5SarpIy1HiuZFB1TTI4Satr2jI4bmRQcdnzukMrGe5WJDYdrATzSEV0bLkOAsRAc0z6d7PB0sNC06unHsYc76U9ja49LT5bTuOWu8/c9GdEA13dP2d3SE0Kzo6KQ/zrS4fsvW925i+GX48j1r9kxNjziWnl+CsxId7eF9eUevoaODolnR0TNLgYNPuFMgUyc3MYZbEE16bgnOTXS6t9PBQW3RqZKRDCHJxnHU9Lhnvgg8sUs13s7aNedbei4XZyc6w/Rvn0bvyKG26FRBdsZIjU+rNoAJvcg0t8BUjQ/SWJNYdLSXOE8jD1GnFDznKqWFnkexyHa8DjQnOnqmKFDhKbeL4eRggt3p4LJ0NksqOlIP0K7Uf8eKpUVZP0my42WhPdHJGXzFPJhayIqDGp+wXoyel0O23AilouNgho7TPS2XQ2yIRsurAQTlcT8oJfd1T+DZ0GvAi5YetwUQxqBt2aJdTYkOCqUVnVDYebdAdkgo8ACy9yPCpaIDmGB5+XAL94GWVQo8Y7ODwM2f3JQJszj15rpGR0H9tAPmGLNLs/UKvMfsMPwJMUJ4xbGylsIsI7I7Z9L6U8QLCOcVZPanUFt0JM/reLLdqW9WmaN0mLIFdPA70OYjBTM7uDmzchisITpAsXGCaryl5XChr1dSJ6UaH7Chm7SDSKZgaSzLeotY25ccegd53LdpufiYHRkg3oJ2hKjGJ8QBYwLAQW3RkTyv48nJ/JcFAVm8/ajSpSidhjd7LQfablkqBg2ITj5tgVIw/K0mNpTGSyoObEuM2K+Hm1KRI/qDNNfruGeNwFvlEl6tRBibER3cXPqDT7y5aGUc2C1MsSXDbK4+TtnsGOMaipLn9had/JAxxLJhZM67rUI13ZVM5UuM2IlO9b2ejIdS9BK0Cazp4Vwlom+V2lszogNxoD/4LL0wwMQFpn9K1VhfhBofJHUmH3bh0GNv0eHGUwhZnoXJOMcOALPzVyGEgGsHEiN2113Dw6E0Nszz8m3cps5QislS4WlGdFKzJejItKIcbJaieCmCDbjdcx+2g8l/mV+Dpg6E88vbU3RkW4nwAv1LZseWkNs5JEZszkk8+4XkzAqWLI6uzZLs+4ZEJ/VW5bnsJzEhPUSSL7p0HcN8isYMuzgGm8szKhHBvUQHw0BaJotq+kDLCmFLD4fSeDxp4ZcYcS6eV4Op52oTVeMx0Q3InehpR3QCPzjGKqPQMYija8kTqhT8GA2MlSsYKQHlXguwlei4HBg95bzMcLOxB5EHVZsZcZQY8SZMtHsL0cuSOdnThOjkGlHSida6+Zyb6ZAJJLJiHoBUdPZhXuSruP/mG2SLYxYxAwYkRrwJ1fRI2wrovKal97USOfuF5/p7jLFnJnle2SEJt8ObALD5esGROlei8IGYRCh/fdLnkqS3VDCxZBbufEQnLziAbDbMeJlITPNfPuhoMPBk4D7BVAxCYsRbMeRtS2NJ1qvFtR49VGNz2DeKtZh5zoQ35tCE6OiIe+AHzYi6h+AEZ/b3kocSmGHCReEB0b/HkPS2GA/FoXnRwR7UzHF8NnkyRr0BfPylY2Jvsmn3mkYcov2Ej87ktcQLTCSSz5yvO5SUyQtMl8f2UmLu0ITopC6upLNDdMwDGN+ggY5FSW5quvPPdXt1lLUj3gk4D9uhWdE5Zszyc18kXg5X0ABR+RHvVWLElLGcrCUiqUleWro8ekyGJTYo8XhoGRRNiE7qpLLOHh/WLGVhO6IiV/LAWxUdXAPEOOWB+JAYWUluCqDrKB1GR+KFKXvMUm9UH+4cPiQiCVL7kXiQJbO6RaMEy9A99SGxBzB2XyXPK3sSrSSGVkQnOSWsbq7p8TG0KjpH6jVOeW8k93zDnA8jckgOa+OcBfZl7Y2XF4JELEDqnZkZ1vk+SSmWeKhCryw5i9mE6OQ6F/cmtSI6qXa8yEByZpmBRAxS5cUgMT7qOUjLMWXl4xk+ROkJoa02V4LZwbN8pjAmDg5NiE5O9UMR+xBSnX0pS0QnY0ysNyFwNqIDJrK3M/djRkkGOiAx5tBzlRgxGOsUMYjsdQPRMUPVm2vJcBXM3QfJc0qVK3le2WAYZ+4fED1EJkPGGYIJFMYfFvdagLMSnYjXYPfGmR2bop0MmA0LWEzc+xjp0g2JEZtyyrwziQe4hujYIRo+r4StOBYvT4mJg0MTogOkEupCxhxCSHToMVzQsriio2e7AtfgMTne9XFuomN5cn25HKxGeNJmiREjvuWXwcEeogObsjsvYG/sxQITYkwcHBoSncQDEDzQvZC+Dn7OESAXndOUAQ5NrhTySBLtZ5AGOhkivDupMUuMWCIGontdWI/JAsdQaR2BCZHeT4pmRCd3YqzC1pBad4W3Cz0+BVwzLYPD3JRlDjg/OQOX59FzyD3XNng6UyZqc6EYAGuJjt1EDJn4UVtck7m+2ozomJ3O5j8eWZDJuxcYIsEOIgOM8oJcKjoOksQw0BfX3D5JjfDkuUiMmCMGFGuIjklm3UdsHGPi4NCM6OiTAzGZI5l7teyJnAtbKgZ7i45ZSFg+ZerHv0yAd35MY3wRomOWXATO2ZgxcXBoS3RyJwv2390KyfVjBYFoH3uLDiDNnHXT56klLg3x7EVnFXHHC0fgNcXEwaEp0bHTzbmLZM/+bInU7BtYkhTo0ILopJZ0ZKifk8QgduBZi07uhVdCvBxtu96ajcHK2xgTB4emRAfIxgACN31vZDemEg4NWxCd7LVF6PKRJLNXMHxc+1akz0ZixBK7lHToUD2MF3WUvsiE7EbSRtxTWo6P5kTHbkiUvokNBZVxI/IJafPtNjjQZc/KyjNkPFJIPZ1n0RFcQ+Fe0rUhMeKQGOQg6dC0HrGXo6Z7zsJPSRtj4uDQnOgAnDhAbOuALaFvXibQWrpa2oeow1YWndywMUE9vJIa2J7DaIkRUzHgQNKhaT2imFvBomNJ+TFxcJDaRKxcyfOiZWhkjX3hxutLYTfCzm6eVLLsgWJv0ZEMjRz9IUvp2iuQs3p9LUiMmIoBBzVEJ+9l0/Pnm9SlkO2HAcbEwaFd0eGkz+sbXr4FwlLgLczpSDQ7txR7io5ej5Px4lL0y5J1rrLOAeBF4OI0XIY8KokRUzHgQHZfnuuRrGsr7S/FopYQB4dmRQdgP5QCd3Ep2B8zU+PT0s6/h+jYISO++ZW/xgjpKnGJUYClXiLbXnwG4oOi9u4gOqwXMyHOOW1FHJLywZg4ODQtOqygsqX0u8pcmJXw/FyIGsMDqeiY4G9gBXaKyD7OJDdySdMDpEYG8eLGw6QB1VAnlBjxHqJj9l0OHJMk39NBXfPz84yJg4PUHmLlSp4XLeMERTdWsHcvB3ramCl+ph3lBhiCWHR2Zkj8JQFJTb1Pz7w8H9roBMOAWMKmxIglz3yp6IiEljlsLep3hDFxcGhedIDixYc6k/Lmmrv5VwgwdMyQcWI3tO5cJ+HiHEUnFsdadC36qxNf3lGjs5+gkYlZYgZUYsR7iI70nlJP1MfijeMT4uBwFqJTMsyiNJ8BublGg3MeEI4xXo18mFEah0hBalS7Uc8ohg0DkMyErMXU1qISI95DdGSBZFfOeItnZQXgh3qfyImLg8NZiA6wZPp2Ru0Jme+TS8UsRBgRbfcSnJvo5OJYLV1PKJbjIDHiPUTHlFHoiW/AmDg4nI3oAKKHtBGXJAHG0FInzTE2rKKQLquoydTwApAYMRUDDkT2TOqRZoyvzOQWLmclOujULSo7uEai4tmIjhpvSwR3SRxmKTniKDFiKgYc1BAdk+JQHkRnU1b2yxEdQJo7sCZLdwTkonnRMbk8SQMLwb48Nhcek1aRF0eJEVMx4KCG6ACreTs26780BJELM5yd6AAl+TKrs+JsFUXLolMjLyq7o0BNFuzFJDHikBjkUEt07JYwol0eo/SWGRW/INT4kJq0OUvRMTdZPsNUk7Fp1xpoTXTM0HZ8vyTjmQLXWGPGJEo1PpTOKEqMOCQGOdQSHaCq96jGB7+Di+Jw+gOM4ZfSWYoOYNYGicab9RgxgFrYU3RMqgFm93S+028xA6oF68bXe1vrIQE+oZsfTlFIjFhiCzVFxwH3cVFqgrq5pl6K2A4jbT1b0QE2dc8p1fi0JPmQA/NwAksW6nH2qRrahq2Be2qTMj+VxhJwPM4r9WwobN4KvVcZlse23Gd/ysirx348jzcaUNMdvJmYBwvhpnbyTKSy0Dam22o+wkCPzTPWPsnzomUUgX1jq3NhwztYgAjljBudN2aQHc+r748JgMOXP5xorO3BvkjsMcwqWYjY0dHxAmHeeHNxWIstDEM6Ojp2hIncLwieFTCXg9DR0fFKYIJJc5Goykz+QW0Mw/Dd4XB4H+DvwzD8ZHkyzMPfAscHifLJ8X/Q8q6urt769V5dXf1Gy4kR5/plhUDKSy5PiAHX4Zdj70vyOXHqjV0rrsvWEV2/1fFKsFpm5pH8DZBqAIatlPqXwY9OLNApAr8H6QTH/xvtgEqpO++3f5RSf9JyEgxOmfo4HA4P/jlXV1fs5SQQllh7UG5K9AL1zma8YmWTeh4hxvTcjlcCm5lZNs3KJXPzo5ooEB1QL8WgIpJiRHSe4Dm4NqwpOujogXOya6OAYRi+PRwOfwfOP2FIECBs9LhQvSXXGqqn45VAtJtajhX2O5agRHSsWHxNRSTFkOhYHgV2TdFBR6fn2OvITuPCu6PnhmjLOxlqheoFab0l13o4HKL783S8AlRLB7fMbYWwFqjoQCC83zC0OAqC7TQzEUkNMQB6vHeeHm5Q0QmcDyE6nkd/jwEdnNbp1ZO838Mw/ECOf3DxlWEYvqcekO+FWA/pidZpjzvJvaKig/vrlYN42yP5PRlH6njBMDsNyr9m4DO1w9zaSIkOQEUHw4aAiHymgVDQiVHgeFcXOvLXa4lOrN5YPT4gIuT4k6HN1dXVG/v3e6XUB18s6LmknAe/nIzofBMQnayH1vGCwflKKJOz7yJtBSo6KbphRKozE+qhT+b4DyuKzvE863nc+uWkAsq2XcdjfTEAIJZ0Fs7B94Ii9R4DylR0UuzDqw6NxUskAt9E2hIlopPzXALkiI5++3v/riI6gUDu50BQeRbYdaBCwZ26xnG0jlS9XNGBx8NtQ8cLh87dkS6R0Dk5+y514IoOGT4kRcRjTHSiAdpaokMDuSjDDoX8v0UDypip848NeTqRKfCTawvVa8vT9XJEB55TrJ0drxTSz2ksXalcAwHRQSe4DgRCj184pSJSGki2gdi/aOcCa4hOKpBLGQso4+/+cYjh+L+7+2brgTfzq53Z49arY2dUdGy9J4IHhgSu4xVDsq/yWtuPloKKjusMoWCoe9tTERGIjs5SpuXb+heLDhWMFEP1AS5Q7B1378dw6PDLZlK/peXH6ALKVHTcPQ54ahhedW+n4xlFn69ZcfvRUtDO70QHoDNX6KChPB0bOMWxM7olDqRj6Xwk2uFcHScNlInOyfF2eHNsE50RigWUqTdmy4UXSMvXwzQ6jArUO8tQpvfAiY4t7+R4P7epo0ODu0vbmtuPliIlOjZPhA4XPlARSRHH0uOd6NiOdSIAS0UncD2h8qgXFwwo07ISxBKR73P1BjwheDNB0bHHn3hbIB3mdbxysL4SqqZ7et6eoB3LFx3gcDi8o4ZPhxYppkQnVH6os5aIDo2H0OsBaMwnFVC2eUnU4/CpN2OHB8SoNxTzobNkJwHrwPUgtynY1o5XiuReqmaWa7ecnBBs5u3JcIgeY9/Gs6EThyjPvuGPf6OdxnYs9/ss1kV+jy57sImG6MR+XcGlJVYk/HZGA7VWpCCct+j0dtj0CffOHUPbGKvXljO7T955J/Zhs6pPrglC7R/T0YHcnbuZ4GjRuTnOAHV0dHRUQ2h70zU+CdzR0dFxBB1mrfFJ4I6Ojo4T4IuPxsvp2492dHRsAGw7ar7q0EZOTkdHx3b4P6ezkbNYTEs3AAAAAElFTkSuQmCC"
};

/* ==========================================================================
   DOM ELEMENTS & HELPERS
   ========================================================================== */
const $ = (id) => document.getElementById(id);

const els = {
    form: $('contratoForm'),
    btnGerarPDF: $('btnGerarPDF'),
    alertContainer: $('alertContainer'),
    headerLogo: $('headerLogo'),
    // Mapeamento dos campos
    fields: {
        modelo_veiculo: $('modelo_veiculo'),
        placa_veiculo: $('placa_veiculo'),
        nome_condutor: $('nome_condutor'),
        cpf_condutor: $('cpf_condutor'),
        rg_condutor: $('rg_condutor'),
        cep_condutor: $('cep_condutor'),
        endereco_condutor: $('endereco_condutor'),
        bairro_condutor: $('bairro_condutor'),
        cidade_condutor: $('cidade_condutor'),
        telefone_condutor: $('telefone_condutor'),
        email_condutor: $('email_condutor'),
        ano_veiculo: $('ano_veiculo'),
        chassi_veiculo: $('chassi_veiculo'),
        renavam_veiculo: $('renavam_veiculo'),
        inicio_contrato: $('inicio_contrato'),
        fim_contrato: $('fim_contrato'),
        valor_mensal: $('valor_mensal'),
        checkMultas: $('checkMultas')
    }
};

/* ==========================================================================
   UTILIDADES UI
   ========================================================================== */
const ui = {
    showAlert: (message, type = 'error') => {
        const alertDiv = document.createElement('div');
        alertDiv.className = `alert show ${type}`;
        alertDiv.textContent = message;
        els.alertContainer.innerHTML = '';
        els.alertContainer.appendChild(alertDiv);
        setTimeout(() => alertDiv.remove(), 5000);
    },

    showError: (fieldId, message) => {
        const input = $(fieldId);
        const errorEl = $(`err-${fieldId}`);
        if (input) {
            input.classList.add('error');
            if (errorEl) {
                errorEl.textContent = message;
                errorEl.classList.add('show');
            }
        }
    },

    clearError: (fieldId) => {
        const input = $(fieldId);
        const errorEl = $(`err-${fieldId}`);
        if (input) {
            input.classList.remove('error');
            if (errorEl) {
                errorEl.classList.remove('show');
                errorEl.textContent = '';
            }
        }
    },

    setToday: () => {
        const hoje = new Date();
        const dia = String(hoje.getDate()).padStart(2, '0');
        const mes = String(hoje.getMonth() + 1).padStart(2, '0');
        const ano = hoje.getFullYear();
        els.fields.inicio_contrato.value = `${dia}/${mes}/${ano}`;
    }
};

/* ==========================================================================
   MÁSCARAS E FORMATAÇÃO
   ========================================================================== */
const masks = {
    valor: (e) => {
        let v = e.target.value.replace(/\D/g, '');
        if (v === '') { e.target.value = ''; return; }
        v = (v / 100).toFixed(2) + '';
        v = v.replace(".", ",");
        v = v.replace(/(\d)(?=(\d{3})+(?!\d))/g, "$1.");
        e.target.value = v;
    },
    data: (e) => {
        let v = e.target.value.replace(/\D/g, '');
        if (v.length > 2) v = v.substring(0, 2) + '/' + v.substring(2);
        if (v.length > 5) v = v.substring(0, 5) + '/' + v.substring(5, 9);
        e.target.value = v;
    },
    cpf: (e) => {
        let v = e.target.value.replace(/\D/g, '').substring(0, 11);
        v = v.replace(/(\d{3})(\d)/, '$1.$2');
        v = v.replace(/(\d{3})\.(\d{3})(\d)/, '$1.$2.$3');
        v = v.replace(/(\d{3})\.(\d{3})\.(\d{3})(\d{1,2})/, '$1.$2.$3-$4');
        e.target.value = v;
    },
    cep: (e) => {
        const v = e.target.value.replace(/\D/g, '').replace(/^(\d{5})(\d)/, '$1-$2');
        e.target.value = v;
    }
};

/* ==========================================================================
   SERVIÇOS (API VIA CEP)
   ========================================================================== */
const buscaCep = async (e) => {
    const cep = e.target.value.replace(/\D/g, '');
    if (cep.length !== 8) return;

    try {
        const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        if (!response.ok) throw new Error('Erro na requisição');
        
        const data = await response.json();
        if (data.erro) {
            ui.showAlert('CEP não encontrado', 'error');
            return;
        }

        els.fields.endereco_condutor.value = data.logradouro || '';
        els.fields.bairro_condutor.value = data.bairro || '';
        els.fields.cidade_condutor.value = `${data.localidade || ''} / ${data.uf || ''}`;
    } catch (error) {
        console.error('Erro ao buscar CEP:', error);
        ui.showAlert('Erro ao buscar CEP. Verifique sua conexão.', 'error');
    }
};

/* ==========================================================================
   VALIDAÇÃO
   ========================================================================== */
const validateForm = () => {
    let isValid = true;
    const f = els.fields;

    // Limpa erros anteriores
    ['modelo_veiculo', 'placa_veiculo', 'nome_condutor'].forEach(id => ui.clearError(id));

    if (!f.placa_veiculo.value.trim()) {
        ui.showError('placa_veiculo', 'Placa é obrigatória');
        isValid = false;
    }
    if (!f.nome_condutor.value.trim()) {
        ui.showError('nome_condutor', 'Nome do condutor é obrigatório');
        isValid = false;
    }
    if (!f.modelo_veiculo.value.trim()) {
        ui.showError('modelo_veiculo', 'Modelo do veículo é obrigatório');
        isValid = false;
    }

    return isValid;
};

/* ==========================================================================
   GERAÇÃO DO PDF
   ========================================================================== */
const drawPdfRow = (doc, label, value, y, margin, contentWidth) => {
    const rowHeight = 7;
    doc.setDrawColor(220, 220, 220);
    doc.rect(margin, y, contentWidth, rowHeight);
    
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.text(label, margin + 2, y + 5);
    
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.text(String(value || ""), margin + 45, y + 5);
    
    return y + rowHeight;
};

async function gerarPDF() {
    if (!validateForm()) {
        ui.showAlert('Por favor, preencha todos os campos obrigatórios.', 'error');
        return;
    }

    try {
        els.btnGerarPDF.disabled = true;
        els.btnGerarPDF.textContent = "Gerando...";

        const { jsPDF } = window.jspdf;
        const doc = new jsPDF('p', 'mm', 'a4');
        const f = els.fields;

        // Dados extraídos do formulário
        const data = {
            nome: f.nome_condutor.value,
            cpf: f.cpf_condutor.value,
            rg: f.rg_condutor.value,
            cep: f.cep_condutor.value,
            endereco: f.endereco_condutor.value,
            bairro: f.bairro_condutor.value,
            cidade: f.cidade_condutor.value,
            tel: f.telefone_condutor.value,
            email: f.email_condutor.value,
            modelo: f.modelo_veiculo.value,
            ano: f.ano_veiculo.value,
            placa: f.placa_veiculo.value,
            chassi: f.chassi_veiculo.value,
            renavam: f.renavam_veiculo.value,
            inicio: f.inicio_contrato.value,
            fim: f.fim_contrato.value,
            valor: f.valor_mensal.value || '0,00',
        };

        const margin = 20;
        const pageWidth = doc.internal.pageSize.getWidth();
        const pageHeight = doc.internal.pageSize.getHeight();
        const contentWidth = pageWidth - margin * 2;
        let y = 20;

        // Função de controle de quebra de página
        const checkPageBreak = (currentY, buffer = 15) => {
            if (currentY > pageHeight - margin - buffer) {
                doc.addPage();
                return margin;
            }
            return currentY;
        };

        // --- PÁGINA 1: ANEXO UNICAMPO ---
        
        // Logo
        if (CONSTANTS.LOGO_BASE64) {
            doc.addImage(CONSTANTS.LOGO_BASE64, 'PNG', margin, 15, 50, 12);
        }

        y = 45;
        doc.setFont("helvetica", "bold");
        doc.setFontSize(12);
        doc.text('ANEXO AO CONTRATO DE LOCAÇÃO DE VEÍCULO', pageWidth / 2, y, { align: 'center' });
        y += 15;

        // Dados da Locatária (Fixo Unicampo)
        doc.setFontSize(10);
        doc.setFont("helvetica", "bold");
        doc.text('LOCATÁRIA:', margin, y);
        y += 5;
        
        const locatariaRows = [
            ['Razão Social', 'Cooperativa de Trabalho dos Profissionais de Agronomia Ltda. Unicampo.'],
            ['CNPJ nº', '72.042.799/0001-90'],
            ['Insc. Estadual', 'Isenta'],
            ['Endereço', 'Av. Carneiro Leão, 65.'],
            ['Bairro', 'Zona 01'],
            ['CEP', '87014-010'],
            ['Cidade/UF', 'Maringá – PR'],
            ['Telefones', '4009-3829'],
            ['EMAIL', 'frota@unicampo.coop.br']
        ];
        
        locatariaRows.forEach(row => {
            y = drawPdfRow(doc, row[0], row[1], y, margin, contentWidth);
        });
        y += 10;

        // 1. Veículo
        y = checkPageBreak(y);
        doc.setFont("helvetica", "bold");
        doc.text('1. DO VEICULO LOCADO', margin, y);
        y += 5;
        
        doc.setFont("helvetica", "normal");
        doc.setFontSize(10);
        doc.text('1.1. A LOCADORA disponibilizará, para a LOCATÁRIA, o seguinte veículo:', margin, y);
        y += 5;

        const veiculoRows = [
            ['VEÍCULO / COR', data.modelo],
            ['ANO / MODELO', data.ano],
            ['PLACA', data.placa],
            ['CHASSI', data.chassi],
            ['RENAVAN', data.renavam]
        ];
        veiculoRows.forEach(row => {
            y = drawPdfRow(doc, row[0], row[1], y, margin, contentWidth);
        });
        y += 8;

        // 1.2 Condutor
        y = checkPageBreak(y);
        doc.text('1.2. Terá como CONDUTOR, que deverá estar devidamente habilitado:', margin, y);
        y += 5;
        
        const condutorRows = [
            ['Nome', data.nome],
            ['CPF', data.cpf],
            ['RG', data.rg],
            ['Endereço/n.o', data.endereco],
            ['BAIRRO', data.bairro],
            ['Cidade / UF', `${data.cidade} CEP ${data.cep}`],
            ['Telefones', data.tel],
            ['EMAIL’S', data.email]
        ];
        condutorRows.forEach(row => {
            y = drawPdfRow(doc, row[0], row[1], y, margin, contentWidth);
        });
        
        // Pula página se não houver espaço para as próximas cláusulas
        if (y > pageHeight - 60) {
            doc.addPage();
            y = margin + 10;
        } else {
            y += 15;
        }

        // 2. Prazo
        doc.setFont("helvetica", "bold");
        doc.setFontSize(11);
        doc.text('2. DO PRAZO DE LOCAÇÃO', margin, y);
        y += 7;
        doc.setFont("helvetica", "normal");
        doc.setFontSize(10);
        doc.text(`2.1. Terá início em: ${data.inicio} termino pactuado em: ${data.fim}`, margin, y);
        y += 7;
        
        const txtProrrog = `2.2. Poderá a locação de referido veículo ser prorrogada, mediante formalização de um e-mail, conforme regras estabelecidas no contrato original.`;
        doc.text(doc.splitTextToSize(txtProrrog, contentWidth), margin, y);
        y += 15;

        // 3. Preço
        doc.setFont("helvetica", "bold");
        doc.setFontSize(11);
        doc.text('3. DO PREÇO E CONDIÇOES', margin, y);
        y += 7;
        doc.setFont("helvetica", "normal");
        doc.setFontSize(10);
        doc.text(`3.1. O preço de locação mensal para referido veículo será de: R$ ${data.valor}`, margin, y);
        y += 7;
        doc.text(`3.2. Os valores serão devidamente reajustáveis conforme disciplinado no contrato principal.`, margin, y);
        y += 15;

        // 4. Parte Integrante
        doc.setFont("helvetica", "bold");
        doc.setFontSize(11);
        doc.text('4. PARTE INTEGRANTE E INSEPARAVEL DO CONTRATO PRINCIPAL', margin, y);
        y += 7;
        doc.setFont("helvetica", "normal");
        const txtParteInt = `4.1. Este anexo é PARTE integrante e inseparável do contrato principal de locação de veículos para pessoa jurídica acima identificado, onde estão disciplinadas as demais condições da locação.`;
        doc.text(doc.splitTextToSize(txtParteInt, contentWidth), margin, y);
        y += 15;

        // 5. Declarações
        doc.setFont("helvetica", "bold");
        doc.setFontSize(11);
        doc.text('5. DAS DECLARAÇOES', margin, y);
        y += 7;
        doc.setFont("helvetica", "normal");
        const txtDecl = `5.1. O LOCATÁRIO/CONDUTOR recebe o veículo em perfeitas condições de uso, conforme devidamente identificadas por seu preposto/condutor no TERMO DE VISTORIA – CHECK-LIST (ANEXO 01), que também é documento integrante e inseparável do contrato de locação identificado.`;
        doc.text(doc.splitTextToSize(txtDecl, contentWidth), margin, y);
        y += 20;

        // Encerramento
        const txtFinal = `Por estarem assim, justas e acordadas, assinam as PARTES o presente ANEXO em 02 (duas) vias de igual teor e forma, na presença das testemunhas devidamente identificadas, dando tudo por bom, firme e valioso.`;
        doc.text(doc.splitTextToSize(txtFinal, contentWidth), margin, y);
        y += 15;

        const hojeData = new Date().toLocaleDateString('pt-BR', { year: 'numeric', month: 'long', day: 'numeric' });
        doc.text(`Maringá-PR, ${hojeData}`, margin, y);

        // Espaço Assinaturas
        if (y > pageHeight - 60) {
            doc.addPage();
            y = 40;
        } else {
            y += 30;
        }

        const x1 = margin;
        const x2 = pageWidth / 2 + 10;

        doc.setFontSize(10);
        doc.text('______________________________________', x1, y);
        doc.text('BENALI RENT A CAR LTDA.', x1, y + 5);
        doc.setFontSize(9);
        doc.text('LOCADORA', x1, y + 10);

        doc.setFontSize(10);
        doc.text('______________________________________', x2, y);
        doc.text(data.nome, x2, y + 5);
        doc.setFontSize(9);
        doc.text('CONDUTOR', x2, y + 10);


        // --- PÁGINAS EXTRAS: MULTAS (Se marcado) ---
        if (f.checkMultas.checked) {
            for (let p = 0; p < 2; p++) {
                doc.addPage();
                const totalForms = 3;
                const formHeight = pageHeight / totalForms;

                for (let i = 0; i < totalForms; i++) {
                    let startY = i * formHeight + 10;

                    if (CONSTANTS.LOGO_BASE64) {
                        doc.addImage(CONSTANTS.LOGO_BASE64, 'PNG', margin, startY, 40, 10);
                    }

                    doc.setFontSize(11);
                    doc.setFont("helvetica", "bold");
                    doc.text("Autorização de Indicação de Condutor/Infrator", pageWidth / 2, startY + 15, { align: 'center' });

                    doc.setFontSize(9);
                    doc.setFont("helvetica", "normal");

                    let currentY = startY + 25;
                    const linha1 = "Eu, ______________________________________________________________________________________, portador do RG nº _________________________________, CPF nº _________________________________, carteira Nacional de Habilitação nº _________________________________, validade ________/________/________.";
                    doc.text(doc.splitTextToSize(linha1, contentWidth), margin, currentY);
                    currentY += 15; // espaço para linhas

                    const linha2 = `Desde já autorizo a _______________________________________________________________________ para fim específico de atender a Resolução nº 404 do CONTRAN, ficando a locadora autorizada a assinar, em meu nome, o campo correspondente à assinatura do condutor infrator, no formulário de identificação do auto de infração nº. ______________________________ do veículo ______________________________ infração mencionado acima.`;
                    doc.text(doc.splitTextToSize(linha2, contentWidth), margin, currentY);
                    currentY += 20;

                    doc.text("Para que surta os efeitos, dato e assino.", margin, currentY);
                    currentY += 8;

                    doc.text(`Maringá ______/______/______.    Assinatura (igual da CNH) _____________________________`, margin, currentY);

                    // Linha de corte
                    if (i < totalForms - 1) {
                        doc.setDrawColor(200);
                        doc.setLineDash([2, 2], 0);
                        doc.line(margin, startY + formHeight - 5, pageWidth - margin, startY + formHeight - 5);
                        doc.setLineDash([]);
                    }
                }
            }
        }

        doc.save(`Anexo_Unicampo_${data.placa}.pdf`);
        ui.showAlert('PDF gerado com sucesso!', 'success');
    } catch (error) {
        console.error('Erro ao gerar PDF:', error);
        ui.showAlert('Erro ao gerar PDF.', 'error');
    } finally {
        els.btnGerarPDF.disabled = false;
        els.btnGerarPDF.textContent = "Baixar Documentos PDF";
    }
}

/* ==========================================================================
   INICIALIZAÇÃO
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    els.headerLogo.src = CONSTANTS.LOGO_BASE64;
    ui.setToday();

    // Listeners
    els.fields.valor_mensal.addEventListener('input', masks.valor);
    els.fields.inicio_contrato.addEventListener('input', masks.data);
    els.fields.fim_contrato.addEventListener('input', masks.data);
    els.fields.cpf_condutor.addEventListener('input', masks.cpf);
    els.fields.cep_condutor.addEventListener('input', masks.cep);
    els.fields.cep_condutor.addEventListener('blur', buscaCep);
    
    // Botão Principal
    els.btnGerarPDF.addEventListener('click', gerarPDF);

    // Limpar erros
    [els.fields.placa_veiculo, els.fields.nome_condutor, els.fields.modelo_veiculo].forEach(el => {
        el.addEventListener('input', (e) => ui.clearError(e.target.id));
    });
});