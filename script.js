// Estado global do carro elétrico
let carState = {
    hoodOpen: false,
    ignitionOn: false,
    headlightsOn: false,
    charging: false,
    parts: {
        electricMotor: { connected: true, name: 'Motor Elétrico', critical: true },
        highVoltageBattery: { connected: true, name: 'Bateria Alta Voltagem', critical: true },
        inverter: { connected: true, name: 'Inversor', critical: true },
        charger: { connected: true, name: 'Carregador', critical: false },
        bms: { connected: true, name: 'BMS (Sistema de Gestão)', critical: true },
        coolingSystem: { connected: true, name: 'Sistema de Resfriamento', critical: false },
        headlightLeft: { connected: true, name: 'Farol Esquerdo', critical: false },
        headlightRight: { connected: true, name: 'Farol Direito', critical: false }
    }
};

let systemVoltage = 400.0;

document.addEventListener('DOMContentLoaded', function() {
    updateSystemStatus();
    updateAllVisuals();
});

function toggleHood() {
    carState.hoodOpen = !carState.hoodOpen;
    const hood = document.getElementById('carHood');
    const engineBay = document.getElementById('engineBay');
    
    if (carState.hoodOpen) {
        hood.classList.add('open');
        engineBay.classList.add('visible');
        hood.textContent = '🚗 Clique para fechar';
    } else {
        hood.classList.remove('open');
        engineBay.classList.remove('visible');
        hood.textContent = '⚡ Clique para abrir o capô';
    }
}

function togglePart(partName) {
    if (!carState.hoodOpen && partName !== 'headlightLeft' && partName !== 'headlightRight') {
        showAlert('⚠️', 'Capô Fechado!', 'Abra o capô primeiro para acessar os componentes do motor!');
        return;
    }

    const part = carState.parts[partName];
    part.connected = !part.connected;
    
    updatePartVisual(partName);
    checkPartEffects(partName, part.connected);
    updateSystemStatus();
}

function updatePartVisual(partName) {
    const element = document.getElementById(partName);
    const part = carState.parts[partName];
    
    if (part.connected) {
        element.classList.remove('disconnected');
        element.classList.add('connected');
    } else {
        element.classList.remove('connected');
        element.classList.add('disconnected');
    }
}

function updateAllVisuals() {
    Object.keys(carState.parts).forEach(partName => {
        updatePartVisual(partName);
    });
}

function checkPartEffects(partName, isConnected) {
    const part = carState.parts[partName];
    
    if (!isConnected) {
        switch(partName) {
            case 'highVoltageBattery':
                showAlert('💥', 'BATERIA HV DESCONECTADA!', 'PERIGO! A bateria de alta voltagem (400V) foi desconectada! Todo o sistema elétrico parou. O carro está completamente morto!');
                carState.ignitionOn = false;
                carState.headlightsOn = false;
                carState.charging = false;
                systemVoltage = 0;
                break;
            case 'electricMotor':
                showAlert('⚡', 'MOTOR ELÉTRICO DESCONECTADO!', 'O motor elétrico foi desconectado! O carro não pode se mover. Sem motor, você está parado!');
                carState.ignitionOn = false;
                break;
            case 'inverter':
                showAlert('🔄', 'INVERSOR DESCONECTADO!', 'O inversor converte corrente DC em AC para o motor! Sem ele, o motor elétrico não funciona. O carro não vai andar!');
                carState.ignitionOn = false;
                break;
            case 'bms':
                showAlert('🧠', 'BMS DESCONECTADO - PERIGO CRÍTICO!', 'O Sistema de Gestão da Bateria (BMS) monitora temperatura, voltagem e corrente! Sem ele, a bateria pode EXPLODIR ou pegar fogo!');
                carState.charging = false;
                break;
            case 'charger':
                showAlert('🔌', 'CARREGADOR DESCONECTADO!', 'O carregador onboard foi desconectado! Você não conseguirá carregar a bateria. Quando a carga acabar, o carro para!');
                carState.charging = false;
                break;
            case 'coolingSystem':
                showAlert('❄️', 'RESFRIAMENTO DESLIGADO!', 'O sistema de resfriamento mantém a bateria e motor em temperatura segura! Sem ele, o carro pode superaquecer e causar danos permanentes!');
                break;
            case 'headlightLeft':
                showAlert('💡', 'Farol Esquerdo Desconectado', 'O farol esquerdo não vai funcionar. Dirigir assim à noite é perigoso e ilegal!');
                break;
            case 'headlightRight':
                showAlert('💡', 'Farol Direito Desconectado', 'O farol direito não vai funcionar. Dirigir assim à noite é perigoso e ilegal!');
                break;
        }
    } else {
        showAlert('✅', `${part.name} Reconectado!`, `O ${part.name} foi reconectado com sucesso ao sistema elétrico.`);
        if (partName === 'highVoltageBattery') {
            systemVoltage = 400.0;
        }
    }
    updateHeadlights();
}

function toggleIgnition() {
    if (!carState.parts.highVoltageBattery.connected) {
        showAlert('❌', 'Sem Bateria HV!', 'Não é possível ligar o sistema sem a bateria de alta voltagem conectada!');
        return;
    }
    if (!carState.parts.bms.connected) {
        showAlert('❌', 'BMS Desconectado!', 'PERIGO! O BMS está desconectado. Ligar o sistema sem ele pode causar explosão!');
        return;
    }
    if (!carState.parts.electricMotor.connected) {
        showAlert('❌', 'Motor Elétrico Desconectado!', 'O motor elétrico está desconectado! Reconecte-o primeiro.');
        return;
    }
    if (!carState.parts.inverter.connected) {
        showAlert('❌', 'Inversor Desconectado!', 'O inversor está desconectado! Sem ele, o motor não funciona.');
        return;
    }
    
    carState.ignitionOn = !carState.ignitionOn;
    
    if (carState.ignitionOn) {
        showAlert('🔋', 'Sistema Ligado!', 'Carro elétrico pronto para dirigir! Todos os sistemas estão ativos. Autonomia: 350km');
        systemVoltage = 400.0;
    } else {
        showAlert('🔋', 'Sistema Desligado', 'O carro elétrico foi desligado. Modo standby ativado.');
    }
    updateSystemStatus();
}

function toggleCharging() {
    if (!carState.parts.highVoltageBattery.connected) {
        showAlert('❌', 'Sem Bateria!', 'Não é possível carregar sem a bateria conectada!');
        return;
    }
    if (!carState.parts.charger.connected) {
        showAlert('❌', 'Carregador Desconectado!', 'O carregador onboard está desconectado! Reconecte-o primeiro.');
        return;
    }
    if (!carState.parts.bms.connected) {
        showAlert('⚠️', 'BMS Desconectado!', 'PERIGO! Carregar sem o BMS pode causar sobrecarga e explosão da bateria!');
        return;
    }
    
    carState.charging = !carState.charging;
    
    if (carState.charging) {
        showAlert('🔌', 'Carregamento Iniciado!', 'Carregando bateria... Tempo estimado: 45 minutos (carregamento rápido). Potência: 50kW');
    } else {
        showAlert('🔌', 'Carregamento Parado', 'O carregamento foi interrompido.');
    }
    updateSystemStatus();
}

function toggleHeadlights() {
    if (!carState.parts.highVoltageBattery.connected) {
        showAlert('❌', 'Sem Energia!', 'Não há energia para ligar os faróis! Conecte a bateria HV primeiro.');
        return;
    }
    
    carState.headlightsOn = !carState.headlightsOn;
    updateHeadlights();
    
    if (carState.headlightsOn) {
        showAlert('💡', 'Faróis LED Ligados', 'Os faróis LED estão acesos. Consumo: 40W (muito eficiente!)');
    } else {
        showAlert('💡', 'Faróis Desligados', 'Os faróis foram apagados.');
    }
}

function updateHeadlights() {
    const leftHeadlight = document.getElementById('headlightLeft');
    const rightHeadlight = document.getElementById('headlightRight');
    
    if (carState.headlightsOn && carState.parts.highVoltageBattery.connected) {
        if (carState.parts.headlightLeft.connected) {
            leftHeadlight.classList.add('on');
        } else {
            leftHeadlight.classList.remove('on');
        }
        if (carState.parts.headlightRight.connected) {
            rightHeadlight.classList.add('on');
        } else {
            rightHeadlight.classList.remove('on');
        }
    } else {
        leftHeadlight.classList.remove('on');
        rightHeadlight.classList.remove('on');
    }
}

function resetAllConnections() {
    Object.keys(carState.parts).forEach(partName => {
        carState.parts[partName].connected = true;
        updatePartVisual(partName);
    });
    systemVoltage = 400.0;
    updateSystemStatus();
    showAlert('✅', 'Sistema Restaurado!', 'Todas as peças do carro elétrico foram reconectadas. Sistema funcionando normalmente.');
}

function updateSystemStatus() {
    const statusElement = document.getElementById('systemStatus');
    const voltageElement = document.getElementById('systemVoltage');
    const activeElement = document.getElementById('activeComponents');
    const problemsElement = document.getElementById('systemProblems');

    if (carState.parts.highVoltageBattery.connected && carState.parts.bms.connected) {
        if (carState.ignitionOn && carState.parts.inverter.connected && carState.parts.electricMotor.connected) {
            systemVoltage = 400.0;
            statusElement.textContent = '🟢 Sistema Pronto para Dirigir';
            statusElement.className = 'status-indicator status-ok';
        } else if (carState.charging && carState.parts.charger.connected) {
            systemVoltage = 400.0;
            statusElement.textContent = '🔌 Carregando Bateria...';
            statusElement.className = 'status-indicator status-warning';
        } else {
            systemVoltage = 400.0;
            statusElement.textContent = '🟡 Sistema Energizado (Standby)';
            statusElement.className = 'status-indicator status-warning';
        }
    } else {
        systemVoltage = 0;
        statusElement.textContent = '🔴 Sistema Sem Energia';
        statusElement.className = 'status-indicator status-error';
    }

    voltageElement.textContent = `${systemVoltage.toFixed(1)}V`;

    const activeComponents = Object.keys(carState.parts)
        .filter(key => carState.parts[key].connected)
        .map(key => carState.parts[key].name);
    
    activeElement.textContent = activeComponents.length > 0 ? activeComponents.join(', ') : 'Nenhum';

    const problems = [];
    if (!carState.parts.highVoltageBattery.connected) problems.push('Bateria HV desconectada');
    if (!carState.parts.electricMotor.connected) problems.push('Motor elétrico desconectado');
    if (!carState.parts.bms.connected) problems.push('BMS desconectado - PERIGO CRÍTICO!');
    if (!carState.parts.inverter.connected && carState.ignitionOn) problems.push('Inversor desconectado');
    if (!carState.parts.coolingSystem.connected) problems.push('Sistema de resfriamento desligado');
    if (carState.headlightsOn && (!carState.parts.headlightLeft.connected || !carState.parts.headlightRight.connected)) {
        problems.push('Farol(is) desconectado(s)');
    }
    
    problemsElement.textContent = problems.length > 0 ? problems.join(', ') : 'Nenhum';
    problemsElement.style.color = problems.length > 0 ? '#c62828' : '#2e7d32';
}

function testSystem() {
    let testResults = [];
    
    if (!carState.parts.highVoltageBattery.connected) {
        testResults.push('❌ Bateria HV desconectada');
    } else {
        testResults.push('✅ Bateria HV OK (400V)');
    }

    if (!carState.parts.electricMotor.connected) {
        testResults.push('❌ Motor elétrico desconectado');
    } else {
        testResults.push('✅ Motor Elétrico OK');
    }

    if (!carState.parts.inverter.connected) {
        testResults.push('❌ Inversor desconectado');
    } else {
        testResults.push('✅ Inversor OK');
    }

    if (!carState.parts.bms.connected) {
        testResults.push('❌ BMS desconectado - PERIGO CRÍTICO!');
    } else {
        testResults.push('✅ BMS OK');
    }

    if (!carState.parts.charger.connected) {
        testResults.push('⚠️ Carregador desconectado');
    } else {
        testResults.push('✅ Carregador OK');
    }

    if (!carState.parts.coolingSystem.connected) {
        testResults.push('⚠️ Sistema de resfriamento desligado');
    } else {
        testResults.push('✅ Resfriamento OK');
    }

    if (!carState.parts.headlightLeft.connected || !carState.parts.headlightRight.connected) {
        testResults.push('⚠️ Um ou mais faróis desconectados');
    } else {
        testResults.push('✅ Faróis LED OK');
    }

    const canStart = carState.parts.highVoltageBattery.connected && 
                   carState.parts.electricMotor.connected && 
                   carState.parts.bms.connected &&
                   carState.parts.inverter.connected;
    
    if (canStart) {
        testResults.push('\n✅ O carro elétrico pode ser ligado!');
        testResults.push('Autonomia estimada: 350km');
    } else {
        testResults.push('\n❌ O carro elétrico NÃO pode ser ligado!');
    }

    const message = testResults.join('\n');
    showAlert('🔍', 'Resultado do Teste do Sistema', message);
}

function showAlert(icon, title, message) {
    document.getElementById('alertIcon').textContent = icon;
    document.getElementById('alertTitle').textContent = title;
    document.getElementById('alertMessage').textContent = message;
    document.getElementById('alertPanel').classList.add('show');
}

function closeAlert() {
    document.getElementById('alertPanel').classList.remove('show');
}

function resetSystem() {
    carState = {
        hoodOpen: false,
        ignitionOn: false,
        headlightsOn: false,
        charging: false,
        parts: {
            electricMotor: { connected: true, name: 'Motor Elétrico', critical: true },
            highVoltageBattery: { connected: true, name: 'Bateria Alta Voltagem', critical: true },
            inverter: { connected: true, name: 'Inversor', critical: true },
            charger: { connected: true, name: 'Carregador', critical: false },
            bms: { connected: true, name: 'BMS (Sistema de Gestão)', critical: true },
            coolingSystem: { connected: true, name: 'Sistema de Resfriamento', critical: false },
            headlightLeft: { connected: true, name: 'Farol Esquerdo', critical: false },
            headlightRight: { connected: true, name: 'Farol Direito', critical: false }
        }
    };
    
    systemVoltage = 400.0;
    updateAllVisuals();
    updateSystemStatus();
    
    const hood = document.getElementById('carHood');
    const engineBay = document.getElementById('engineBay');
    hood.classList.remove('open');
    engineBay.classList.remove('visible');
    hood.textContent = '⚡ Clique para abrir o capô';
    
    showAlert('✅', 'Sistema Resetado!', 'O carro elétrico foi restaurado ao estado original.');
}
